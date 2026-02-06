import { organizations, getNewOrganizationId } from "@/data/organizations";
// Tambahkan import organizationRoles untuk mengecek hubungan User dan Organisasi
import { organizationRoles } from "@/data/organization-role";

export async function GET(request) {
  const { searchParams } = new URL(request.url);

  const id = searchParams.get("id");
  const status = searchParams.get("status");
  const userId = searchParams.get("userId"); // Ambil query userId

  // 1. Filter berdasarkan ID Organisasi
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

  // 2. Filter berdasarkan userId (Mencari organisasi yang diikuti user)
  if (userId) {
    // Cari semua organizationId di data organizationRoles yang userId-nya cocok
    const userOrgIds = organizationRoles
      .filter((r) => String(r.userId || r.user_id) === String(userId))
      .map((r) => String(r.organizationId || r.organization_id));

    // Ambil detail organisasi yang ID-nya ada dalam daftar di atas
    const userOrgs = organizations.filter((org) =>
      userOrgIds.includes(String(org.id)),
    );

    return Response.json(userOrgs, { status: 200 });
  }

  // 3. Filter berdasarkan status
  if (status) {
    const statusLower = status.toLowerCase().trim();

    const filtered = organizations.filter((o) => {
      const rawType = o.status || o.organization_status; // fallback jika field berbeda

      if (Array.isArray(rawType)) {
        return rawType.some(
          (t) => String(t).toLowerCase().trim() === statusLower,
        );
      }

      if (typeof rawType === "string") {
        const typeList = rawType.split(",").map((x) => x.toLowerCase().trim());
        return typeList.includes(statusLower);
      }

      return false;
    });

    return Response.json(filtered, { status: 200 });
  }

  // Jika tidak ada query, kembalikan semua
  return Response.json(organizations, { status: 200 });
}

export async function POST(request) {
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
