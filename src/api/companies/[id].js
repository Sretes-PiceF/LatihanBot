import { companies } from "../../../data/companies";

export default function handler(req, res) {
  const { id } = req.query;
  const companyId = parseInt(id);
  const index = companies.findIndex((c) => c.id === companyId);
  const company = companies[index];

  if (!company) {
    return res.status(404).json({ message: "Perusahaan tidak ditemukan" });
  }

  // --- GET DETAIL ---
  if (req.method === "GET") {
    return res.status(200).json(company);
  }

  // --- PUT (UPDATE) ---
  if (req.method === "PUT") {
    const { name, industry, location, website } = req.body;

    companies[index] = {
      ...company,
      name: name || company.name,
      industry: industry || company.industry,
      location: location || company.location,
      website: website || company.website,
    };

    return res.status(200).json({
      message: "Data perusahaan berhasil diupdate",
      data: companies[index],
    });
  }

  // --- DELETE ---
  if (req.method === "DELETE") {
    companies.splice(index, 1);
    return res.status(200).json({ message: `Perusahaan ID ${id} berhasil dihapus` });
  }

  return res.status(405).json({ message: "Method Not Allowed" });
}