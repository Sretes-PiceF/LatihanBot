import { NextResponse } from "next/server";
import { mails } from "@/data/mails";
import { organizations } from "@/data/organizations";

export async function GET(request, { params }) {
  // 1. Pada Next.js terbaru, params perlu di-await (jika menggunakan Next 15)
  // 2. Gunakan .toString() untuk memastikan perbandingan ID selalu cocok
  const { id } = await params;

  const mail = mails.find((m) => m.id.toString() === id.toString());

  if (!mail) {
    // Pesan error diubah agar tidak pakai kata "email"
    return NextResponse.json({ error: "Not Found" }, { status: 404 });
  }

  const sender = organizations.find((org) => org.id === mail.from);
  const receiver = organizations.find((org) => org.id === mail.to);

  const detailMail = {
    // Semua data dari mails.ts masuk (termasuk field 'file' yang berisi HTML surat)
    ...mail,
    senderName: sender?.name || "Unknown Sender",
    senderEmail: sender?.email || "no-reply@email.com",
    senderLogo: sender?.logo || null,
    receiverName: receiver?.name || "Unknown Receiver",
    receiverEmail: receiver?.email || "receiver@email.com",
  };

  return NextResponse.json(detailMail);
}

export async function PATCH(request, { params }) {
  const { id } = await params;
  const body = await request.json();

  const mailIndex = mails.findIndex((m) => m.id.toString() === id.toString());

  if (mailIndex !== -1) {
    if (body.read !== undefined) mails[mailIndex].read = body.read;
    if (body.isArchived !== undefined)
      mails[mailIndex].isArchived = body.isArchived;

    return NextResponse.json({ success: true });
  }

  return NextResponse.json({ error: "Not Found" }, { status: 404 });
}
