import AboutView from "@/components/AboutView";
import { pageMetadata } from "@/data/seo";

// Server component supaya halaman ini punya metadata sendiri.
// Seluruh tampilannya ada di components/AboutView.jsx.
export const metadata = pageMetadata({
  title: "About — Raihan Ramadhan",
  description:
    "Creative developer in Jakarta working across design, development and DevOps. See how I work and what I can build for you.",
  path: "/about",
});

export default function AboutPage() {
  return <AboutView />;
}