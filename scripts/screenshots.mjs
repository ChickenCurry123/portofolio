// Mengambil screenshot bagian atas tiap situs, lalu menyimpannya ke public/projects/.
//
// Persiapan (sekali saja):
//   npm i -D playwright
//   npx playwright install chromium
//
// Jalankan dari root proyek:
//   node scripts/screenshots.mjs
//
// Hasilnya dipakai oleh data/projects.js. Cek tiap gambar setelahnya:
// kalau ada yang menangkap layar loading atau terpotong aneh, ambil ulang manual
// (Chrome DevTools: Ctrl+Shift+P, ketik "screenshot", pilih "Capture screenshot").
import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";

const targets = [
  { slug: "duta-semesta", url: "https://dutasemesta.vercel.app/", wait: 4000 },
  { slug: "baliko", url: "https://baliko-website.vercel.app/", wait: 2500 },
  // DokterKopi punya layar loading 0-100%, jadi tunggu lebih lama.
  { slug: "dokterkopi", url: "https://dokterkopi.vercel.app/", wait: 7000 },
  { slug: "rastani-coffee", url: "https://rastani-coffe.vercel.app/", wait: 4000 },
  { slug: "async-job-scout", url: "https://async-jobscout.vercel.app/", wait: 2500 },
  { slug: "metanoia-journal", url: "https://metanoia-journal.vercel.app/", wait: 4000 },
  { slug: "portofolio-fauziah", url: "https://portofolio-fauziah.vercel.app/", wait: 3000 },
];

const outDir = "public/projects";
await mkdir(outDir, { recursive: true });

const browser = await chromium.launch();
// Rasio 4:3, sama dengan kartu di halaman /work.
const context = await browser.newContext({
  viewport: { width: 1440, height: 1080 },
  deviceScaleFactor: 1,
});

for (const t of targets) {
  const page = await context.newPage();
  try {
    await page.goto(t.url, { waitUntil: "load", timeout: 45000 });
    await page.waitForTimeout(t.wait ?? 3000);
    await page.screenshot({
      path: `${outDir}/${t.slug}.jpg`,
      type: "jpeg",
      quality: 85,
    });
    console.log("OK    ", t.slug);
  } catch (err) {
    console.log("GAGAL ", t.slug, "-", err.message.split("\n")[0]);
  } finally {
    await page.close();
  }
}

await browser.close();
console.log("\nSelesai. Cek gambar di", outDir);