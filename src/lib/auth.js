// src/lib/auth.js
"use client";

const STORAGE_KEY = "session_user";

export const auth = {
  // Simpan user ke LocalStorage saat login
  save: (user) => {
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
      // Trigger event agar komponen lain tahu ada perubahan storage (opsional tapi bagus)
      window.dispatchEvent(new Event("storage"));
    }
  },

  // Ambil user yang sedang login
  getUser: () => {
    if (typeof window !== "undefined") {
      const data = localStorage.getItem(STORAGE_KEY);
      try {
        return data ? JSON.parse(data) : null;
      } catch (e) {
        return null;
      }
    }
    return null;
  },

  // Hapus sesi saat logout
  logout: () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem(STORAGE_KEY);
      window.dispatchEvent(new Event("storage"));
    }
  },

  // Cek apakah user sedang login (return boolean)
  isLoggedIn: () => {
    if (typeof window !== "undefined") {
      return !!localStorage.getItem(STORAGE_KEY);
    }
    return false;
  },
};
