import { organizations } from "../../../data/organizations";

export default function handler(req, res) {
  const { id } = req.query;
  const orgId = parseInt(id);

  const index = organizations.findIndex(o => o.id === orgId);

  // ---- NOT FOUND ----
  if (index === -1) {
    return res.status(404).json({ message: "Organization tidak ditemukan" });
  }

  // ---- GET ----
  if (req.method === "GET") {
    return res.status(200).json(organizations[index]);
  }

  // ---- PATCH ----
  if (req.method === "PATCH") {
    const updated = { ...organizations[index], ...req.body };
    organizations[index] = updated;

    return res.status(200).json({
      message: "Organization berhasil diupdate",
      data: updated,
    });
  }

  // ---- DELETE ----
  if (req.method === "DELETE") {
    organizations.splice(index, 1);

    return res.status(200).json({ message: "Organization berhasil dihapus" });
  }

  return res.status(405).json({ message: "Method Not Allowed" });
}
