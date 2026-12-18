import { SITE_URL } from "@/data/seo";

// Aturan untuk mesin pencari. Tersedia di /robots.txt
export default function robots() {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}