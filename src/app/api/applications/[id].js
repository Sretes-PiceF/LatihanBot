import { applications } from "../../../data/applications";
import {
  organization_members,
  getNewOrgMemberId,
} from "../../../data/organizationMembers";
import { internships } from "../../../data/internships";

export default function handler(req, res) {
  const { id } = req.query;
  const appId = parseInt(id);

  const app = applications.find((a) => a.id === appId);

  if (!app) {
    return res.status(404).json({ message: "Application tidak ditemukan!" });
  }

  // =======================
  // GET BY ID
  // =======================
  if (req.method === "GET") {
    return res.status(200).json(app);
  }

  // =======================
  // PATCH (UPDATE STATUS)
  // =======================
  if (req.method === "PATCH") {
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({ message: "Status wajib dikirim!" });
    }

    app.status = status;

    // === AUTO JOIN ORGANIZATION ===
    if (status === "accepted") {
      // Ambil internship untuk mencari organization_id
      const internship = internships.find((i) => i.id === app.internship_id);

      if (!internship) {
        return res.status(500).json({
          message: "Internship tidak ditemukan, tidak bisa join organisasi.",
        });
      }

      const organization_id = internship.organization_id;
      const user_id = app.user_id;

      // Cek apakah user sudah menjadi member
      const alreadyMember = organization_members.find(
        (m) => m.organization_id === organization_id && m.user_id === user_id
      );

      if (!alreadyMember) {
        organization_members.push({
          id: getNewOrgMemberId(),
          organization_id,
          user_id,
          role: "member",
        });
      }
    }

    return res.status(200).json({
      message: "Status Pendaftaran diperbarui",
      data: app,
    });
  }

  // =======================
  // DELETE
  // =======================
  if (req.method === "DELETE") {
    const index = applications.findIndex((a) => a.id === appId);
    applications.splice(index, 1);

    return res.status(200).json({
      message: "Pendaftaran dihapus",
    });
  }

  return res.status(405).json({ message: "Method Not Allowed" });
}
