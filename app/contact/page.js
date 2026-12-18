import ContactView from "@/components/ContactView";
import { pageMetadata } from "@/data/seo";

// Halaman ini sengaja berupa server component supaya bisa punya metadata sendiri.
// Seluruh tampilannya ada di components/ContactView.jsx.
export const metadata = pageMetadata({
  title: "Contact — Raihan Ramadhan",
  description:
    "Tell me about your project. Get in touch for web design, development and DevOps work.",
  path: "/contact",
});

export default function ContactPage() {
  return <ContactView />;
}