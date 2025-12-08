import { companies, getNewCompanyId } from "../../../data/companies";

export default function handler(req, res) {
  // --- GET ALL ---
  if (req.method === "GET") {
    return res.status(200).json(companies);
  }

  // --- POST (CREATE) ---
  if (req.method === "POST") {
    const { name, industry, location, website } = req.body;

    if (!name || !industry || !location) {
      return res.status(400).json({ message: "Nama, Industri, dan Lokasi wajib diisi!" });
    }

    const newCompany = {
      id: getNewCompanyId(),
      name,
      industry,
      location,
      website: website || "",
    };

    companies.push(newCompany);

    return res.status(201).json({
      message: "Perusahaan berhasil ditambahkan",
      data: newCompany,
    });
  }

  return res.status(405).json({ message: "Method Not Allowed" });
}