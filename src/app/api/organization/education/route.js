import {
  organization_education,
  addEducationDetail,
} from "../../../../data/organization_education";

export default function handler(req, res) {
  if (req.method === "GET") {
    return res.status(200).json(organization_education);
  }

  if (req.method === "POST") {
    const { id, institution_type, accreditation, rector_name, founded_year } =
      req.body;

    if (!id || !institution_type) {
      return res
        .status(400)
        .json({ message: "ID dan institution_type wajib diisi!" });
    }

    const newDetail = {
      id,
      institution_type,
      accreditation: accreditation || "",
      rector_name: rector_name || "",
      founded_year: founded_year || null,
    };

    addEducationDetail(newDetail);

    return res.status(201).json({
      message: "Detail instansi berhasil ditambahkan",
      data: newDetail,
    });
  }

  return res.status(405).json({ message: "Method Not Allowed" });
}
