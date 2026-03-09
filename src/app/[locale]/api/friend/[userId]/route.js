import { friendships } from "@/data/friendships";
import { users } from "@/data/users";
import { NextResponse } from "next/server";

export async function GET(request, { params }) {
  const userId = parseInt(params.userId);

  // Cari pertemanan yang statusnya 'accepted' dan melibatkan userId ini
  const userFriendships = friendships.filter(
    (f) =>
      (f.requester_id === userId || f.addressee_id === userId) &&
      f.status === "accepted",
  );

  // Map untuk mendapatkan detail info user teman (bukan info diri sendiri)
  const friendList = userFriendships.map((f) => {
    const friendId =
      f.requester_id === userId ? f.addressee_id : f.requester_id;
    const friendInfo = users.find((u) => u.id === friendId);
    return {
      friendshipId: f.id,
      ...friendInfo,
      since: f.created_at,
    };
  });

  return NextResponse.json(friendList);
}
