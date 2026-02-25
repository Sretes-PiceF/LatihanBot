import { NextResponse } from "next/server";
import { mails } from "@/data/mails";
import { organizations } from "@/data/organizations";

const stripHtml = (html) => (html ? html.replace(/<[^>]*>?/gm, "") : "");

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const orgId = searchParams.get("orgId"); // Untuk Kotak Masuk (to)
  const senderId = searchParams.get("senderId"); // Untuk Terkirim (from)
  const isArchived = searchParams.get("isArchived") === "true";

  let filteredMails = mails;

  // Jika URL memanggil ?orgId=... (Kotak Masuk)
  if (orgId) {
    filteredMails = mails.filter((mail) => mail.to === parseInt(orgId));
  }
  // Jika URL memanggil ?senderId=... (Surat Keluar)
  else if (senderId) {
    filteredMails = mails.filter((mail) => mail.from === parseInt(senderId));
  } else if (isArchived) {
    filteredMails = mails.filter((mail) => mail.to === perseInt(orgId));
  }

  // Gabungkan data agar muncul nama pengirim & penerima
  const list = filteredMails.map((mail) => {
    const sender = organizations.find((org) => org.id === mail.from);
    const receiver = organizations.find((org) => org.id === mail.to);

    return {
      id: mail.id,
      subject: mail.subject,
      senderName: sender?.name || `Unknown Org (${mail.from})`,
      senderLogo: sender?.logo || null,
      receiverName: receiver?.name || `Unknown Org (${mail.to})`, // Tambahkan ini untuk UI Surat Keluar
      snippet: stripHtml(mail.description).substring(0, 100),
      date: mail.date,
      read: mail.read,
      isArchived: mail.isArchived,
      hasAttachment: mail.file !== null,
    };
  });

  return NextResponse.json(list);
}
