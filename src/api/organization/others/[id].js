import { organization_others } from "../../../../data/organization_others";

export default function handler(req, res) {
  const { id } = req.query;
  const orgId = parseInt(id);

  const index = organization_others.findIndex(o => o.id === orgId);

  if (index === -1) {
    return res.status(404).json({ message: "Other detail tidak ditemukan" });
  }

  // ---- GET ----
  if (req.method === "GET") {
    return res.status(200).json(organization_others[index]);
  }

  // ---- PATCH ----
  if (req.method === "PATCH") {
    const updated = { ...organization_others[index], ...req.body };
    organization_others[index] = updated;

    return res.status(200).json({
      message: "Other detail berhasil diupdate",
      data: updated,
    });
  }

  // ---- DELETE ----
  if (req.method === "DELETE") {
    organization_others.splice(index, 1);

    return res.status(200).json({
      message: "Other detail berhasil dihapus",
    });
  }

  return res.status(405).json({ message: "Method Not Allowed" });
}
