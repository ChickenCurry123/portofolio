import NotFoundView from "@/components/NotFoundView";

// Halaman yang tampil untuk alamat yang tidak ada. Status HTTP-nya tetap 404,
// dan `robots` meminta mesin pencari tidak mengindeksnya.
export const metadata = {
  title: "Page not found — Raihan Ramadhan",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return <NotFoundView />;
}