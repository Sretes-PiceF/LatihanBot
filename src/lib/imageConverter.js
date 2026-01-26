/**
 * Mengonversi file gambar apa pun ke format WebP
 * @param {File} file - Objek file asli (png, jpg, dll)
 * @param {number} quality - Kualitas hasil (0.1 - 1.0)
 * @returns {Promise<File>} - Mengembalikan Promise berisi objek File WebP
 */
export const convertToWebP = (file, quality = 0.8) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target.result;
      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0);

        canvas.toBlob(
          (blob) => {
            if (blob) {
              const webpFile = new File(
                [blob],
                file.name.replace(/\.[^/.]+$/, "") + ".webp",
                { type: "image/webp" },
              );
              resolve(webpFile);
            } else {
              reject(new Error("Gagal mengonversi gambar ke WebP"));
            }
          },
          "image/webp",
          quality,
        );
      };
      img.onerror = (err) => reject(err);
    };
    reader.onerror = (err) => reject(err);
  });
};
