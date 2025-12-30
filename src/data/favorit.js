// data/favorit.js

export let favorites = [
  // Favorit yang sudah ada sebelumnya
  {
    id: 1,
    userId: 41,
    targetId: 1,
    targetType: "internship",
    createdAt: "2024-03-20T10:00:00Z",
  },
  {
    id: 2,
    userId: 41,
    targetId: 1,
    targetType: "user",
    createdAt: "2024-03-22T08:30:00Z",
  },
  {
    id: 3,
    userId: 41,
    targetId: 1,
    targetType: "organization",
    createdAt: "2024-03-23T09:00:00Z",
  },

  // --- DATA BARU: Favorit Blog (Artikel Tersimpan) ---
  // Salsabila (41) menyimpan artikel tentang Microservices (Blog ID 1)
  {
    id: 8,
    userId: 41,
    targetId: 1,
    targetType: "blog",
    createdAt: "2025-12-26T10:00:00Z",
  },
  // Rosyid (1) menyimpan artikel tentang Game VR (Blog ID 2) dan AI (Blog ID 9)
  {
    id: 9,
    userId: 1,
    targetId: 2,
    targetType: "blog",
    createdAt: "2025-12-27T11:00:00Z",
  },
  {
    id: 10,
    userId: 1,
    targetId: 9,
    targetType: "blog",
    createdAt: "2025-12-27T12:00:00Z",
  },
  // Aditya (42) menyimpan artikel Linux (Blog ID 19)
  {
    id: 11,
    userId: 42,
    targetId: 19,
    targetType: "blog",
    createdAt: "2025-12-28T08:00:00Z",
  },
];

export const addFavorite = (userId, targetId, targetType) => {
  const newFav = {
    id: favorites.length + 1,
    userId: parseInt(userId),
    targetId: parseInt(targetId),
    targetType: targetType, // 'internship' | 'user' | 'organization' | 'blog'
    createdAt: new Date().toISOString(),
  };
  favorites.push(newFav);
  return newFav;
};

export const removeFavorite = (userId, targetId, targetType) => {
  favorites = favorites.filter(
    (f) =>
      !(
        f.userId === parseInt(userId) &&
        f.targetId === parseInt(targetId) &&
        f.targetType === targetType
      )
  );
  return true;
};
