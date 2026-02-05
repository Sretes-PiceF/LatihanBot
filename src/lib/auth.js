// src/lib/auth.js
"use client";

const STORAGE_KEY = "session_user";
const ORG_KEY = "maganghub_active_org";
const VIEWMODE_KEY = "maganghub_view_mode";
const COOKIES = "cookiesAccepted";

export const auth = {
  // =========================
  // SIMPAN USER SAAT LOGIN
  // =========================
  save: (user) => {
    if (typeof window === "undefined") return;

    localStorage.setItem(STORAGE_KEY, JSON.stringify(user));

    // Trigger event agar komponen lain update (opsional tapi bagus)
    window.dispatchEvent(new Event("storage"));
  },
  getToken: () => {
    if (typeof window === "undefined") return null;
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return null;
    try {
      const parsed = JSON.parse(data);
      // Mengambil token dari dalam objek user
      return parsed.token || parsed.accessToken || null;
    } catch (e) {
      return null;
    }
  },

  // =========================
  // AMBIL USER + NORMALISASI ROLE
  // =========================
  getUser: () => {
    if (typeof window === "undefined") return null;

    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return null;

    try {
      const parsed = JSON.parse(data);

      // 🔥 NORMALISASI ROLES
      let roles = [];

      /**
       * FORMAT YANG DIDUKUNG:
       * roles: "{MEMBER}"
       * roles: "{MEMBER,ADMIN}"
       * roles: ["MEMBER", "ADMIN"]
       * role : "MEMBER"
       */
      if (typeof parsed.roles === "string") {
        roles = parsed.roles
          .replace(/[{}]/g, "") // hapus { }
          .split(",")
          .map((r) => r.trim().toLowerCase())
          .filter(Boolean);
      } else if (Array.isArray(parsed.roles)) {
        roles = parsed.roles.map((r) => r.toLowerCase());
      } else if (typeof parsed.role === "string") {
        roles = [parsed.role.toLowerCase()];
      }

      return {
        ...parsed,
        roles, // ⬅️ roles sudah bersih & siap dipakai
      };
    } catch (e) {
      console.error("Failed to parse session_user:", e);
      return null;
    }
  },

  // =========================
  // LOGOUT
  // =========================
  logout: () => {
    if (typeof window === "undefined") return;
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(ORG_KEY);
    localStorage.removeItem(VIEWMODE_KEY);
    localStorage.removeItem(COOKIES);
    window.dispatchEvent(new Event("storage"));
  },

  // =========================
  // CEK LOGIN
  // =========================
  isLoggedIn: () => {
    if (typeof window === "undefined") return false;
    return !!localStorage.getItem(STORAGE_KEY);
  },
};
