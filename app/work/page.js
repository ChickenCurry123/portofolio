import WorkView from "@/components/WorkView";
import { pageMetadata } from "@/data/seo";

// Server component supaya halaman Work punya metadata sendiri.
// Seluruh tampilannya ada di components/WorkView.jsx.
export const metadata = pageMetadata({
  title: "Work — Raihan Ramadhan",
  description:
    "Selected projects: websites and web apps for local businesses, a community foundation, a car dealer and more.",
  path: "/work",
});

export default function WorkPage() {
  return <WorkView />;
}