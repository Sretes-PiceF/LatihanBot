import { organization_companies } from "../../../../data/organization_companies";

export default function handler(req, res) {
  const { id } = req.query;
  const orgId = parseInt(id);

  const index = organization_companies.findIndex(c => c.id === orgId);

  if (index === -1) {
    return res.status(404).json({ message: "Company detail tidak ditemukan" });
  }

  // ---- GET ----
  if (req.method === "GET") {
    return res.status(200).json(organization_companies[index]);
  }

  // ---- PATCH ----
  if (req.method === "PATCH") {
    const updated = { ...organization_companies[index], ...req.body };
    organization_companies[index] = updated;

    return res.status(200).json({
      message: "Company detail berhasil diupdate",
      data: updated,
    });
  }

  // ---- DELETE ----
  if (req.method === "DELETE") {
    organization_companies.splice(index, 1);

    return res.status(200).json({
      message: "Company detail berhasil dihapus",
    });
  }

  return res.status(405).json({ message: "Method Not Allowed" });
}
