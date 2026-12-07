// Info yang dipakai lebih dari satu tempat. Ubah di sini saja.
//
// GANTI = isian sementara, pastikan benar sebelum dipublikasikan.
export const site = {
  name: "Raihan Ramadhan",
  firstName: "Raihan",

  // Email ini sama dengan yang dipakai di Footer.jsx. Ganti kalau mau alamat lain.
  email: "raihanramadhan.contact@gmail.com",

  phone: "+62 895-6030-05825",
  // Format wa.me: kode negara + nomor, tanpa "+", spasi, atau "0" di depan.
  whatsapp: "62895603005825",

  location: "Jakarta, Indonesia",
  status: "Available",
  focus: (
  <>
    Fullstack Development
    <br />
    & DevOps Engineering
  </>
), // dari bagian About di beranda
  experience: "2+ years", // dari bagian About di beranda

  // Foto. Simpan filenya di folder public/, lalu tulis path-nya di sini.
  //   avatar : foto bulat di halaman Contact (disarankan persegi, minimal 500x500)
  //   photo  : foto lebar di halaman About (disarankan landscape, minimal 1400px lebar)
  // Foto bulat dibuat otomatis dari hero1.png oleh: node scripts/make-avatar.mjs
  // Hasilnya public/avatar.png. JALANKAN SKRIP ITU DULU, kalau tidak fotonya tidak akan muncul.
  avatar: "/avatar.png",
  // Posisi pemotongan: "x y" dalam persen. Hasil skrip sudah persegi, jadi biasanya cukup "50% 50%".
  avatarPosition: "50% 50%",
  photo: "/hero2.png",
  // Posisi pemotongan foto About: "x y" dalam persen. "50% 30%" = tengah, agak ke atas.
  // Kepala terpotong? kecilkan angka kedua ("50% 0%"). Kaki/badan bawah terpotong? besarkan ("50% 60%").
  photoPosition: "50% 30%",

  // Link tanpa parameter pelacak (utm_*, jplx) supaya bersih.
  // Urutan: yang profesional dulu.
  socials: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/muhammadraihanramadhan",
    },
    { label: "GitHub", href: "https://github.com/ChickenCurry123" },
    { label: "Instagram", href: "https://www.instagram.com/raihan.adhan" },
  ],
};