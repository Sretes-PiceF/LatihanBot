import { applications, getNewApplicationId } from "../../../data/applications";

export default function handler(req, res) {
  // =======================
  // GET ALL
  // =======================
  if (req.method === "GET") {
    const { user_id, internship_id } = req.query;

    // Filter berdasarkan user (riwayat lamaran user)
    if (user_id) {
      const list = applications.filter(a => a.user_id === parseInt(user_id));
      return res.status(200).json(list);
    }

    // Filter berdasarkan internship (daftar pelamar lowongan)
    if (internship_id) {
      const list = applications.filter(a => a.internship_id === parseInt(internship_id));
      return res.status(200).json(list);
    }

    return res.status(200).json(applications);
  }

  // =======================
  // POST (APPLY INTERNSHIP)
  // =======================
  if (req.method === "POST") {
    const { internship_id, user_id } = req.body;

    if (!internship_id || !user_id) {
      return res.status(400).json({
        message: "internship_id dan user_id wajib diisi!"
      });
    }

    // Cegah apply 2x ke lowongan yang sama
    const existing = applications.find(
      a => a.internship_id === parseInt(internship_id) && a.user_id === parseInt(user_id)
    );

    if (existing) {
      return res.status(400).json({
        message: "Kamu sudah mengajukan lowongan ini!"
      });
    }

    const newApplication = {
      id: getNewApplicationId(),
      internship_id: parseInt(internship_id),
      user_id: parseInt(user_id),
      status: "submitted",
      applied_at: new Date().toISOString().split("T")[0],
    };

    applications.push(newApplication);

    return res.status(201).json({
      message: "Pengajuan berhasil dikirim!",
      data: newApplication
    });
  }

  return res.status(405).json({ message: "Method Not Allowed" });
}
