import {
  organizations,
  getNewOrganizationId,
} from "../../../data/organizations";

export default function handler(req, res) {
  if (req.method === "GET") {
    return res.status(200).json(organizations);
  }

  if (req.method === "POST") {
    const { name, type, logo_url, email, phone, website, address } = req.body;

    if (!name || !type) {
      return res.status(400).json({ message: "Name dan type wajib diisi!" });
    }

    const newOrg = {
      id: getNewOrganizationId(),
      name,
      type,
      logo_url: logo_url || "",
      email: email || "",
      phone: phone || "",
      website: website || "",
      address: address || "",
    };

    organizations.push(newOrg);

    return res.status(201).json({
      message: "Organization berhasil ditambahkan",
      data: newOrg,
    });
  }

  return res.status(405).json({ message: "Method Not Allowed" });
}
