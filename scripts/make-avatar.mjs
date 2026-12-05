// Membuat foto bulat (public/avatar.png) dari public/hero1.png.
//
// Cara kerja:
//   1. Membuang tepi transparan di sekeliling sosokmu, supaya kepala jadi bagian paling atas.
//   2. Mengambil persegi dari BAGIAN ATAS (kepala dan bahu), lebarnya selebar sosokmu.
//   3. Mengecilkannya jadi 600x600 dan menyimpannya.
//
// Jalankan dari root proyek:
//   node scripts/make-avatar.mjs                      (memakai public/hero1.png)
//   node scripts/make-avatar.mjs public/namafile.png  (memakai file lain)
//
// `sharp` sudah ikut terpasang bersama Next.js, jadi tidak perlu install apa-apa.
import sharp from "sharp";
import { existsSync, readdirSync } from "node:fs";

const SOURCE = process.argv[2] ?? "public/hero1.png";
const OUTPUT = "public/avatar.png";

// Geser potongan ke bawah (0 = tepat dari atas, 0.1 = turun 10% dari sisa tinggi).
// Naikkan sedikit kalau ujung kepalamu terpotong atau terlalu mepet.
const OFFSET = 0;

if (!existsSync(SOURCE)) {
  console.log(`File tidak ditemukan: ${SOURCE}\n`);
  const images = existsSync("public")
    ? readdirSync("public").filter((f) => /\.(png|jpe?g|webp)$/i.test(f))
    : [];
  console.log("Gambar yang ada di folder public:");
  console.log(images.length ? images.map((f) => `  - public/${f}`).join("\n") : "  (tidak ada)");
  console.log("\nJalankan lagi dengan file yang benar, misalnya:");
  console.log("  node scripts/make-avatar.mjs public/namafile.png");
  process.exit(1);
}

const original = await sharp(SOURCE).metadata();
console.log(`Ukuran asli  : ${original.width} x ${original.height}`);

const trimmed = await sharp(SOURCE).trim().toBuffer({ resolveWithObject: true });
const { width, height } = trimmed.info;
console.log(`Setelah trim : ${width} x ${height}`);

const size = Math.min(width, height);
const left = Math.round((width - size) / 2);
const top = Math.round((height - size) * OFFSET);

await sharp(trimmed.data)
  .extract({ left, top, width: size, height: size })
  .resize(600, 600)
  .png()
  .toFile(OUTPUT);

console.log(`\nSelesai: ${OUTPUT}`);