import { internships, getNewInternshipId } from "../../../data/internships";

export default function handler(req, res) {
  // --- GET ALL ---
  if (req.method === "GET") {
    // Fitur filter: /api/internships?company_id=1
    const { company_id } = req.query;
    
    if (company_id) {
      const filtered = internships.filter(i => i.company_id === parseInt(company_id));
      return res.status(200).json(filtered);
    }
    
    return res.status(200).json(internships);
  }

  // --- POST (CREATE) ---
  if (req.method === "POST") {
    const { company_id, title, type, stipend, status } = req.body;

    if (!company_id || !title || !type) {
      return res.status(400).json({ message: "Company ID, Judul, dan Tipe wajib diisi!" });
    }

    const newInternship = {
      id: getNewInternshipId(),
      company_id: parseInt(company_id),
      title,
      type,
      stipend: stipend || "Unpaid",
      status: status || "active",
      posted_at: new Date().toISOString().split('T')[0],
    };

    internships.push(newInternship);

    return res.status(201).json({
      message: "Lowongan berhasil diterbitkan",
      data: newInternship,
    });
  }

  return res.status(405).json({ message: "Method Not Allowed" });
}