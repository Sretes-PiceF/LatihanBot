export const slugify = (text) => {
  // 1. Validasi: Jika text null, undefined, atau bukan apa-apa, kembalikan string kosong
  if (!text) return "";

  return text
    .toString() // Mengubah ke string (aman jika inputnya angka)
    .toLowerCase() // Ubah ke huruf kecil
    .trim() // Hapus spasi di awal & akhir
    .replace(/\s+/g, "-") // Ganti spasi dengan -
    .replace(/[^\w-]+/g, "") // Hapus karakter non-word (simbol dll)
    .replace(/--+/g, "-") // Ganti multiple - dengan single -
    .replace(/^-+/, "") // Hapus - di awal
    .replace(/-+$/, ""); // Hapus - di akhir
};
