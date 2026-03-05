export const detectMailFields = (text) => {
  if (!text) return [];
  const regex = /\{\{\s*(.*?)\s*\}\}/g;
  const fields = [];
  let match;
  while ((match = regex.exec(text)) !== null) {
    const key = match[1].trim();
    if (!fields.includes(key)) fields.push(key);
  }
  return fields;
};

export const processMailContent = (text, fieldValues) => {
  if (!text) return "";
  let content = text;
  const detected = detectMailFields(text);

  detected.forEach((key) => {
    const val = fieldValues[key];

    if (key === "table_members") {
      const selectedMembers = fieldValues["member_name"] || [];
      if (selectedMembers.length > 0) {
        content = content.replace(
          new RegExp(`\\{\\{\\s*${key}\\s*\\}\\}`, "g"),
          `<table style="width:100%; border-collapse:collapse; margin:16px 0; border: 1px solid #e2e8f0;">
            <thead>
              <tr style="background-color:#f8fafc;">
                <th style="border:1px solid #e2e8f0; padding:10px; text-align:center;">No</th>
                <th style="border:1px solid #e2e8f0; padding:10px;">Nama</th>
                <th style="border:1px solid #e2e8f0; padding:10px;">Keterangan</th>
              </tr>
            </thead>
            <tbody>
              ${selectedMembers
                .map(
                  (m, i) => `
                <tr>
                  <td style="border:1px solid #e2e8f0; padding:10px; text-align:center;">${i + 1}</td>
                  <td style="border:1px solid #e2e8f0; padding:10px;">${m}</td>
                  <td style="border:1px solid #e2e8f0; padding:10px;">Anggota</td>
                </tr>`,
                )
                .join("")}
            </tbody>
          </table>`,
        );
      } else {
        content = content.replace(
          new RegExp(`\\{\\{\\s*${key}\\s*\\}\\}`, "g"),
          "[Tabel kosong: pilih member]",
        );
      }
    } else {
      // Pastikan pengganti minimal string kosong agar tidak muncul "undefined" di teks
      const replacement = Array.isArray(val) ? val.join(", ") : val || "";
      content = content.replace(
        new RegExp(`\\{\\{\\s*${key}\\s*\\}\\}`, "g"),
        replacement,
      );
    }
  });

  return content;
};
