// app/api/blog/route.js
import { NextResponse } from "next/server";
import { BLOG_POSTS } from "@/data/blog";
import { users } from "@/data/users";

export async function GET(request) {
  const { searchParams } = new URL(request.url);

  const q = searchParams.get("q")?.toLowerCase() || "";
  const categoryParam = searchParams.get("category") || "all";
  const month = searchParams.get("month") || "all";
  const year = searchParams.get("year") || "all";
  const sort = searchParams.get("sort") || "newest";

  // --- TAMBAHKAN PARAMETER PAGE & LIMIT ---
  const page = parseInt(searchParams.get("page")) || 1;
  const limit = parseInt(searchParams.get("limit")) || 8;

  try {
    let filteredPosts = [...BLOG_POSTS];

    // 1. Filter Berdasarkan Pencarian (LOGIKA KAMU)
    if (q) {
      filteredPosts = filteredPosts.filter(
        (post) =>
          post.title.toLowerCase().includes(q) ||
          post.subtitle?.toLowerCase().includes(q),
      );
    }

    // 2. Filter Berdasarkan Kategori (LOGIKA KAMU)
    if (categoryParam !== "all") {
      const selectedCategories = categoryParam.split(",");
      filteredPosts = filteredPosts.filter((post) =>
        selectedCategories.includes(post.category),
      );
    }

    // 3. Filter Berdasarkan Bulan (LOGIKA KAMU)
    if (month !== "all") {
      filteredPosts = filteredPosts.filter((post) => {
        const postDate = new Date(post.date);
        return postDate.getMonth().toString() === month;
      });
    }

    // 4. Filter Berdasarkan Tahun (LOGIKA KAMU)
    if (year !== "all") {
      filteredPosts = filteredPosts.filter((post) => {
        const postDate = new Date(post.date);
        return postDate.getFullYear().toString() === year;
      });
    }

    // 5. Gabungkan Data Author (LOGIKA KAMU)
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
          : { name: "Unknown", avatar: null, role: "Unknown" },
      };
    });

    // 6. Sorting Logic (LOGIKA KAMU)
    postsWithAuthors.sort((a, b) => {
      if (sort === "newest") return new Date(b.date) - new Date(a.date);
      if (sort === "oldest") return new Date(a.date) - new Date(b.date);
      if (sort === "title-az") return a.title.localeCompare(b.title);
      return 0;
    });

    // --- BAGIAN BARU: LOGIKA PAGINATION (SLICING) ---
    const totalItems = postsWithAuthors.length;
    const totalPages = Math.ceil(totalItems / limit);
    const startIndex = (page - 1) * limit;
    const paginatedPosts = postsWithAuthors.slice(
      startIndex,
      startIndex + limit,
    );

    return NextResponse.json({
      status: "success",
      total: totalItems, // Total seluruh data setelah difilter
      data: paginatedPosts, // HANYA KIRIM 8 DATA (atau sesuai limit)
      pagination: {
        totalItems,
        totalPages,
        currentPage: page,
      },
    });
  } catch (error) {
    return NextResponse.json(
      { status: "error", message: "Internal Server Error" },
      { status: 500 },
    );
  }
}
