"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
} from "framer-motion";
import { useScrollLock } from "@/components/SmoothScroll";
import { useLanguage } from "@/components/LanguageProvider";

/**
 * Transisi antar halaman (satu overlay global, dipasang sekali di layout.js).
 *
 * Urutan saat pindah halaman:
 *   1. Panel gelap NAIK dari bawah (tepi atasnya melengkung ke atas) sampai menutupi layar.
 *   2. Setelah layar penuh, label halaman ("Work", "About", "Home") muncul di tengah.
 *   3. Router pindah ke halaman baru (di balik panel).
 *   4. Panel naik KELUAR lewat atas (tepi bawahnya melengkung ke bawah), halaman baru terbuka.
 *
 * Bentuk panel: lengkung atas (15vh) + badan (100vh) + lengkung bawah (15vh) = 130vh.
 * Posisinya dinyatakan dalam persen dari tinggi panel itu sendiri (130vh):
 *   BELOW = 100vh / 130vh          -> panel persis di bawah layar (tidak terlihat)
 *   COVER = -15vh  / 130vh         -> badan panel menutupi seluruh layar
 *   ABOVE = -100%                  -> panel sudah keluar lewat atas
 */

const easing = [0.76, 0, 0.24, 1];
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const BELOW = 76.923;
const COVER = -11.538;
const ABOVE = -100;

const COLOR = "#1C1D20";

const LABELS = { work: "Work", about: "About", contact: "Contact" };

// Nama kunci kamus ("home", "work", ...) untuk sebuah path: "/work/abc" -> "work".
function navKey(pathname = "/") {
  return pathname.split("/").filter(Boolean)[0] ?? "home";
}

// Label default dari path: "/" -> Home, "/work" -> Work, "/work/abc" -> Work.
export function labelFor(pathname = "/") {
  const first = pathname.split("/").filter(Boolean)[0];
  if (!first) return "Home";
  return LABELS[first] ?? first.charAt(0).toUpperCase() + first.slice(1);
}

const PageTransitionContext = createContext({
  navigate: () => {},
  covered: false, // true selama layar tertutup panel
  introDone: true, // true kalau sapaan "Hello" di beranda sudah pernah diputar
  setIntroDone: () => {},
});

export const usePageTransition = () => useContext(PageTransitionContext);

export function PageTransitionProvider({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const { tOr } = useLanguage();

  // Dibekukan saat pertama render: membuka langsung halaman selain beranda
  // (misalnya refresh di /work) berarti layar sudah tertutup sejak awal.
  const [startsCovered] = useState(pathname !== "/");

  const y = useMotionValue(startsCovered ? COVER : BELOW);
  const transform = useMotionTemplate`translateY(${y}%)`;

  // Label yang dipaksa dari klik (sudah diterjemahkan). Kalau kosong, label diturunkan dari path.
  const [labelOverride, setLabelOverride] = useState(null);
  const [showLabel, setShowLabel] = useState(startsCovered);
  const [covered, setCovered] = useState(startsCovered);
  const [busy, setBusy] = useState(startsCovered);

  // Kunci scroll (Lenis) selama layar tertutup panel transisi
  useScrollLock(busy);
  // Kalau situs pertama kali dibuka di halaman selain beranda, sapaan "Hello" dilewati.
  const [introDone, setIntroDone] = useState(startsCovered);

  const busyRef = useRef(startsCovered);
  const arrivalResolver = useRef(null);

  // Halaman baru sudah tampil -> beri tahu navigate() supaya lanjut membuka panel.
  useEffect(() => {
    arrivalResolver.current?.();
    arrivalResolver.current = null;
  }, [pathname]);

  // Panel keluar lewat atas, lalu direset ke bawah layar untuk transisi berikutnya.
  const reveal = useCallback(async () => {
    setCovered(false);
    setShowLabel(false);
    await animate(y, ABOVE, { duration: 0.9, ease: easing });
    y.set(BELOW);
    setBusy(false);
    busyRef.current = false;
  }, [y]);

  const navigate = useCallback(
    async (href, nextLabel) => {
      if (busyRef.current) return;
      busyRef.current = true;
      setBusy(true);
      setLabelOverride(nextLabel);
      setCovered(true);

      // 1. Panel naik sampai menutupi layar
      await animate(y, COVER, { duration: 0.9, ease: easing });

      // 2. Baru sekarang label muncul
      setShowLabel(true);
      await wait(700);

      // 3. Pindah halaman, lalu tunggu sampai halaman baru benar-benar ter-render
      const arrived = new Promise((resolve) => {
        arrivalResolver.current = resolve;
      });
      router.push(href);
      await Promise.race([arrived, wait(4000)]);
      await wait(150);

      // 4. Panel keluar
      await reveal();
    },
    [router, y, reveal]
  );

  // Buka langsung halaman selain beranda: tahan label sebentar, lalu panel keluar.
  useEffect(() => {
    if (!startsCovered) return;
    let cancelled = false;
    (async () => {
      await wait(1000);
      if (!cancelled) await reveal();
    })();
    return () => {
      cancelled = true;
    };
  }, [startsCovered, reveal]);

  // Diturunkan saat render, jadi ikut berganti kalau bahasa berubah
  // (misalnya saat halaman dibuka langsung di /work dan pilihan bahasa baru terbaca).
  const label =
    labelOverride ?? tOr(`navigation.${navKey(pathname)}`, labelFor(pathname));

  const value = useMemo(
    () => ({ navigate, covered, introDone, setIntroDone }),
    [navigate, covered, introDone]
  );

  return (
    <PageTransitionContext.Provider value={value}>
      {children}

      {/* OVERLAY TRANSISI */}
      <motion.div
        aria-hidden={!busy}
        style={{ transform }}
        className={`fixed left-0 top-0 z-[10000] h-[130vh] w-full will-change-transform ${
          busy ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        {/* Lengkung atas: menggembung ke atas */}
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="block h-[15vh] w-full"
          aria-hidden="true"
        >
          <path d="M0 100 Q50 -100 100 100 Z" fill={COLOR} />
        </svg>

        {/* Badan panel + label */}
        <div
          className="relative -mt-px flex h-screen items-center justify-center"
          style={{ backgroundColor: COLOR }}
        >
          <motion.div
            animate={{ opacity: showLabel ? 1 : 0, y: showLabel ? 0 : 20 }}
            transition={{ duration: 0.5, ease: easing }}
            className="flex items-center gap-4 text-white"
            role="status"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-white" />
            <span className="text-4xl font-light md:text-6xl">{label}</span>
          </motion.div>
        </div>

        {/* Lengkung bawah: menggembung ke bawah */}
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="-mt-px block h-[15vh] w-full"
          aria-hidden="true"
        >
          <path d="M0 0 Q50 200 100 0 Z" fill={COLOR} />
        </svg>
      </motion.div>
    </PageTransitionContext.Provider>
  );
}

/**
 * Pengganti <Link> yang memutar transisi saat pindah ke halaman LAIN.
 * Link ke bagian di halaman yang sama (misalnya "/#about" saat sudah di beranda)
 * dibiarkan memakai perilaku bawaan Next (scroll biasa).
 */
export function TransitionLink({ href, label, onClick, children, ...props }) {
  const { navigate } = usePageTransition();
  const { tOr } = useLanguage();

  const handleClick = (event) => {
    onClick?.(event);
    if (event.defaultPrevented) return;

    // Biarkan klik dengan tombol modifier (buka tab baru, dll.) berjalan normal
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }

    const target = new URL(href, window.location.origin);
    if (target.pathname === window.location.pathname) return;

    event.preventDefault();
    navigate(
      href,
      label ?? tOr(`navigation.${navKey(target.pathname)}`, labelFor(target.pathname))
    );
  };

  return (
    <Link href={href} onClick={handleClick} {...props}>
      {children}
    </Link>
  );
}