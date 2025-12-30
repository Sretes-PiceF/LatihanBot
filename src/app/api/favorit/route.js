// app/api/favorites/route.js
import { NextResponse } from "next/server";
import { users } from "@/data/users";
import { internships } from "@/data/internships";
import { organizations } from "@/data/organizations";
import { BLOG_POSTS } from "@/data/blog"; // Import data blog
import { favorites, addFavorite, removeFavorite } from "@/data/favorit";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get("userId");
  const type = searchParams.get("type"); // misal: 'blog'

  if (!userId) {
    return NextResponse.json({ message: "userId diperlukan" }, { status: 400 });
  }

  let userFavorites = favorites.filter((f) => f.userId === parseInt(userId));

  if (type) {
    userFavorites = userFavorites.filter((f) => f.targetType === type);
  }

  // "Join" data secara dinamis berdasarkan targetType
  const result = userFavorites.map((fav) => {
    let detail = null;

    switch (fav.targetType) {
      case "internship":
        detail = internships.find((i) => i.id === fav.targetId);
        break;
      case "user":
        detail = users.find((u) => u.id === fav.targetId);
        break;
      case "organization":
        detail = organizations.find((o) => o.id === fav.targetId);
        break;
      case "blog":
        detail = BLOG_POSTS.find((b) => b.id === fav.targetId);
        break;
    }

    return {
      ...fav,
      data: detail,
    };
  });

  return NextResponse.json(result);
}

// POST dan DELETE tetap sama karena parameternya sudah fleksibel
export async function POST(request) {
  const body = await request.json();
  const { userId, targetId, targetType } = body;

  if (!userId || !targetId || !targetType) {
    return NextResponse.json(
      { message: "Data tidak lengkap" },
      { status: 400 }
    );
  }

  const exists = favorites.find(
    (f) =>
      f.userId === parseInt(userId) &&
      f.targetId === parseInt(targetId) &&
      f.targetType === targetType
  );

  if (exists) {
    return NextResponse.json(
      { message: "Sudah ada di favorit" },
      { status: 400 }
    );
  }

  const newEntry = addFavorite(userId, targetId, targetType);
  return NextResponse.json({ message: "Berhasil ditambah", data: newEntry });
}

export async function DELETE(request) {
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get("userId");
  const targetId = searchParams.get("targetId");
  const targetType = searchParams.get("targetType");

  removeFavorite(userId, targetId, targetType);
  return NextResponse.json({ message: "Berhasil dihapus" });
}
