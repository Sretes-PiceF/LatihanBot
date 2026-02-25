import { NextResponse } from "next/server";
import { mails } from "@/data/mails";
import { organizations } from "@/data/organizations";

const stripHtml = (html) => (html ? html.replace(/<[^>]*>?/gm, "") : "");

export async function GET(request) {
  const { searchParams } = new URL(request.url);

  const orgId = searchParams.get("orgId");
  const senderId = searchParams.get("senderId");
  // Ambil isArchived dari param, jika tidak ada default ke false (untuk inbox)
  const isArchivedParam = searchParams.get("isArchived");
  const targetIsArchived = isArchivedParam === "true";

  let filteredMails = [...mails];

  // 1. Filter berdasarkan Organisasi (Siapa yang punya email ini)
  if (orgId) {
    // Filter email masuk (to) milik organisasi tertentu
    filteredMails = filteredMails.filter((mail) => mail.to === parseInt(orgId));
  } else if (senderId) {
    // Filter email keluar (from) milik organisasi tertentu
    filteredMails = filteredMails.filter(
      (mail) => mail.from === parseInt(senderId),
    );
  }

  // 2. Filter berdasarkan Status Arsip (PENTING: ini harus berdiri sendiri/tidak di else if)
  // Jadi dia menyaring hasil dari filter nomor 1 di atas
  filteredMails = filteredMails.filter((mail) => {
    // Pastikan field isArchived di data ada, jika tidak ada anggap false
    const mailStatus = mail.isArchived || false;
    return mailStatus === targetIsArchived;
  });

  // 3. Mapping data untuk UI
  const list = filteredMails.map((mail) => {
    const sender = organizations.find((org) => org.id === mail.from);
    const receiver = organizations.find((org) => org.id === mail.to);

    return {
      id: mail.id,
      subject: mail.subject,
      senderName: sender?.name || `Unknown Org (${mail.from})`,
      senderLogo: sender?.logo || null,
      receiverName: receiver?.name || `Unknown Org (${mail.to})`,
      snippet: stripHtml(mail.description).substring(0, 100),
      date: mail.date,
      read: mail.read,
      isArchived: mail.isArchived,
      hasAttachment: !!mail.file,
    };
  });

  return NextResponse.json(list);
}
