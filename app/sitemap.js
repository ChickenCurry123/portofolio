import { SITE_URL } from "@/data/seo";

// Daftar halaman untuk mesin pencari. Tersedia di /sitemap.xml
export default function sitemap() {
  const now = new Date();

  return ["", "/work", "/about", "/contact"].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}