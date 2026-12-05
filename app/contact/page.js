import ContactView from "@/components/ContactView";

// Halaman ini sengaja berupa server component supaya bisa punya metadata sendiri.
// Seluruh tampilannya ada di components/ContactView.jsx.
export const metadata = {
  title: "Contact — Raihan Ramadhan",
  description:
    "Tell me about your project. Get in touch for web design and development work.",
};

export default function ContactPage() {
  return <ContactView />;
}