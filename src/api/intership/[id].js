import { internships } from "../../../data/internships";

export default function handler(req, res) {
  const { id } = req.query;
  const internshipId = parseInt(id);
  const index = internships.findIndex((i) => i.id === internshipId);
  const internship = internships[index];

  if (!internship) {
    return res.status(404).json({ message: "Lowongan tidak ditemukan" });
  }

  // --- GET DETAIL ---
  if (req.method === "GET") {
    return res.status(200).json(internship);
  }

  // --- PUT (UPDATE) ---
  if (req.method === "PUT") {
    const { title, type, stipend, status } = req.body;

    internships[index] = {
      ...internship,
      title: title || internship.title,
      type: type || internship.type,
      stipend: stipend || internship.stipend,
      status: status || internship.status,
    };

    return res.status(200).json({
      message: "Lowongan berhasil diupdate",
      data: internships[index],
    });
  }

  // --- DELETE ---
  if (req.method === "DELETE") {
    internships.splice(index, 1);
    return res.status(200).json({ message: `Lowongan ID ${id} berhasil dihapus` });
  }

  return res.status(405).json({ message: "Method Not Allowed" });
}