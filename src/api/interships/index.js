import { internships, getNewInternshipId } from "../../../data/internships";
import { organizations } from "../../../data/organizations";

export default function handler(req, res) {
  // --- GET ALL ---
  if (req.method === "GET") {
    const { organization_id } = req.query;

    // Filter: /api/internships?organization_id=1
    if (organization_id) {
      const filtered = internships.filter(
        i => i.organization_id === parseInt(organization_id)
      );
      return res.status(200).json(filtered);
    }

    return res.status(200).json(internships);
  }

  // --- POST (CREATE) ---
  if (req.method === "POST") {
    const {
      organization_id,
      title,
      description,
      type,
      duration,
      skills_required,
      qualifications,
      work_location,
      open_positions,
      stipend,
      deadline,
      status
    } = req.body;

    // Validasi dasar
    if (!organization_id || !title || !type) {
      return res.status(400).json({
        message: "Organization ID, Judul, dan Tipe wajib diisi!"
      });
    }

    // Validasi organization
    const org = organizations.find(o => o.id === parseInt(organization_id));
    if (!org) {
      return res.status(404).json({ message: "Organization tidak ditemukan!" });
    }

    if (org.type !== "company") {
      return res.status(400).json({
        message: "Internship hanya bisa ditambahkan ke organization bertipe 'company'"
      });
    }

    const newInternship = {
      id: getNewInternshipId(),
      organization_id: parseInt(organization_id),
      title,
      description: description || "",
      type, // onsite / hybrid / remote
      duration: duration || "3 months",
      qualifications: qualifications || "",
      skills_required: skills_required || [],
      work_location: work_location || "",
      open_positions: open_positions || 1,
      stipend: stipend || "Unpaid",
      deadline: deadline || null,
      status: status || "active",
      posted_at: new Date().toISOString().split("T")[0],
    };

    internships.push(newInternship);

    return res.status(201).json({
      message: "Lowongan berhasil diterbitkan",
      data: newInternship,
    });
  }

  return res.status(405).json({ message: "Method Not Allowed" });
}
