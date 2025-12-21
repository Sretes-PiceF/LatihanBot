import { organization_education } from "@/data/organization_education";

export default function handler(req, res) {
  const { id } = req.query;
  const orgId = parseInt(id);

  const index = organization_education.findIndex((e) => e.id === orgId);

  if (index === -1) {
    return res
      .status(404)
      .json({ message: "Education detail tidak ditemukan" });
  }

  // ---- GET ----
  if (req.method === "GET") {
    return res.status(200).json(organization_education[index]);
  }

  // ---- PATCH ----
  if (req.method === "PATCH") {
    const updated = { ...organization_education[index], ...req.body };
    organization_education[index] = updated;

    return res.status(200).json({
      message: "Education detail berhasil diupdate",
      data: updated,
    });
  }

  // ---- DELETE ----
  if (req.method === "DELETE") {
    organization_education.splice(index, 1);

    return res.status(200).json({
      message: "Education detail berhasil dihapus",
    });
  }

  return res.status(405).json({ message: "Method Not Allowed" });
}
