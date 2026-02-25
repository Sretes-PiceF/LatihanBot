import { NextResponse } from "next/server";
import { mails } from "@/data/mails";
import { organizations } from "@/data/organizations";

// Hapus semua deklarasi tipe TS seperti "request: Request"
export async function GET(request, { params }) {
  const mail = mails.find((m) => m.id === params.id);

  if (!mail) {
    return NextResponse.json({ error: "Email not found" }, { status: 404 });
  }

  // Ambil data detail pengirim dan penerima
  const sender = organizations.find((org) => org.id === mail.from);
  const receiver = organizations.find((org) => org.id === mail.to);

  const detailMail = {
    ...mail,
    senderName: sender?.name || "Unknown Sender",
    senderEmail: sender?.email || "no-reply@email.com",
    senderLogo: sender?.logo || null,
    receiverName: receiver?.name || "Unknown Receiver",
  };

  return NextResponse.json(detailMail);
}
