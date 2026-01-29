import { organizations, getNewOrganizationId } from "@/data/organizations";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");

  // Jika ada query ?id=...
  if (id) {
    const org = organizations.find((o) => String(o.id) === String(id));
    if (!org) {
      return Response.json(
        { message: "Organization tidak ditemukan" },
        { status: 404 },
      );
    }
    return Response.json(org, { status: 200 });
  }

  // Jika tidak ada query, kembalikan semua
  return Response.json(organizations, { status: 200 });
}

export async function POST(request) {
  // ... kode POST kamu tetap sama ...
  const body = await request.json();
  const { name, type, logo_url, email, phone, website, address } = body;

  if (!name || !type) {
    return Response.json(
      { message: "Name dan type wajib diisi!" },
      { status: 400 },
    );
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
  return Response.json(
    { message: "Organization berhasil ditambahkan", data: newOrg },
    { status: 201 },
  );
}
