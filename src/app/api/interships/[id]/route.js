import { internships } from "../../../data/internships";

export default function handler(req, res) {
  const { id } = req.query;
  const internshipId = parseInt(id);

  // Cek apakah data ada
  const internship = internships.find((i) => i.id === internshipId);

  if (!internship) {
    return res.status(404).json({ message: "Internship tidak ditemukan!" });
  }

  // =======================
  // 🔵 GET BY ID
  // =======================
  if (req.method === "GET") {
    return res.status(200).json(internship);
  }

  // =======================
  // 🟠 PATCH (UPDATE)
  // =======================
  if (req.method === "PATCH") {
    const { title, type, stipend, status, description, location, requirements } = req.body;

    // Update hanya field yang dikirim
    if (title !== undefined) internship.title = title;
    if (type !== undefined) internship.type = type;
    if (stipend !== undefined) internship.stipend = stipend;
    if (status !== undefined) internship.status = status;
    if (description !== undefined) internship.description = description;
    if (location !== undefined) internship.location = location;
    if (requirements !== undefined) internship.requirements = requirements;

    return res.status(200).json({
      message: "Internship berhasil diperbarui",
      data: internship,
    });
  }

  // =======================
  // 🔴 DELETE
  // =======================
  if (req.method === "DELETE") {
    const index = internships.findIndex((i) => i.id === internshipId);
    internships.splice(index, 1);

    return res.status(200).json({ message: "Internship berhasil dihapus" });
  }

  return res.status(405).json({ message: "Method Not Allowed" });
}
