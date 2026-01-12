// app/api/blog/[id]/route.js
import { NextResponse } from "next/server";
import { GET_BLOG_DETAIL, GET_RELATED_POSTS } from "@/data/blog";

export async function GET(request, { params }) {
  const { id } = await params;

  try {
    const post = GET_BLOG_DETAIL(id);

    if (!post) {
      return NextResponse.json(
        { status: "error", message: "Artikel tidak ditemukan" },
        { status: 404 }
      );
    }

    const related = GET_RELATED_POSTS(id, post.category);

    return NextResponse.json({
      status: "success",
      data: {
        ...post,
        relatedPosts: related,
      },
    });
  } catch (error) {
    return NextResponse.json(
      { status: "error", message: "Gagal mengambil data" },
      { status: 500 }
    );
  }
}
