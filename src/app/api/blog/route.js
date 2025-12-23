// app/api/blog/route.js
import { NextResponse } from "next/server";
import { BLOG_POSTS } from "@/data/blog";
import { users } from "@/data/users";

export async function GET(request) {
  const { searchParams } = new URL(request.url);

  // Ambil query params
  const q = searchParams.get("q")?.toLowerCase() || "";
  const category = searchParams.get("category") || "all";
  const month = searchParams.get("month") || "all";
  const year = searchParams.get("year") || "all";
  const sort = searchParams.get("sort") || "newest";

  try {
    let filteredPosts = [...BLOG_POSTS];

    // 1. Filter Berdasarkan Pencarian (Judul & Subtitle)
    if (q) {
      filteredPosts = filteredPosts.filter(
        (post) =>
          post.title.toLowerCase().includes(q) ||
          post.subtitle?.toLowerCase().includes(q)
      );
    }

    // 2. Filter Berdasarkan Kategori
    if (category !== "all") {
      filteredPosts = filteredPosts.filter(
        (post) => post.category === category
      );
    }

    // 3. Filter Berdasarkan Bulan
    if (month !== "all") {
      filteredPosts = filteredPosts.filter((post) => {
        const postDate = new Date(post.date);
        return postDate.getMonth().toString() === month;
      });
    }

    // 4. Filter Berdasarkan Tahun
    if (year !== "all") {
      filteredPosts = filteredPosts.filter((post) => {
        const postDate = new Date(post.date);
        return postDate.getFullYear().toString() === year;
      });
    }

    // 5. Gabungkan Data Author dari file users.js
    const postsWithAuthors = filteredPosts.map((post) => {
      const author = users.find((u) => u.id === post.authorId);
      return {
        ...post,
        author: author
          ? {
              name: author.name,
              avatar: author.avatar,
              role: author.role_display || author.headline,
            }
          : { name: "Orange Member", avatar: null, role: "Contributor" },
      };
    });

    // 6. Sorting Logic
    postsWithAuthors.sort((a, b) => {
      if (sort === "newest") return new Date(b.date) - new Date(a.date);
      if (sort === "oldest") return new Date(a.date) - new Date(b.date);
      if (sort === "title-az") return a.title.localeCompare(b.title);
      return 0;
    });

    return NextResponse.json({
      status: "success",
      total: postsWithAuthors.length,
      data: postsWithAuthors,
    });
  } catch (error) {
    return NextResponse.json(
      { status: "error", message: "Internal Server Error" },
      { status: 500 }
    );
  }
}
