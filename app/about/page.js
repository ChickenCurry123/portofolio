import AboutView from "@/components/AboutView";

// Server component supaya halaman ini punya metadata sendiri.
// Seluruh tampilannya ada di components/AboutView.jsx.
export const metadata = {
  title: "About — Raihan Ramadhan",
  description:
    "Creative developer based in Jakarta. I design and build websites and full-stack apps.",
};

export default function AboutPage() {
  return <AboutView />;
}