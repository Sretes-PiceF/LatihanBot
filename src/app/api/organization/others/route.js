import {
  organization_others,
  addOtherDetail,
} from "../../../../data/organization_others";

export default function handler(req, res) {
  if (req.method === "GET") {
    return res.status(200).json(organization_others);
  }

  if (req.method === "POST") {
    const { id, category, description } = req.body;

    if (!id) {
      return res.status(400).json({ message: "ID wajib diisi!" });
    }

    const newDetail = {
      id,
      category: category || "",
      description: description || "",
    };

    addOtherDetail(newDetail);

    return res.status(201).json({
      message: "Detail organisasi (other) berhasil ditambahkan",
      data: newDetail,
    });
  }

  return res.status(405).json({ message: "Method Not Allowed" });
}
