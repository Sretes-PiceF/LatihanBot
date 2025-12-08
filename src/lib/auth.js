export const auth = {
  save(user) {
    localStorage.setItem("user", JSON.stringify(user));
  },

  get() {
    const data = localStorage.getItem("user");
    return data ? JSON.parse(data) : null;
  },

  logout() {
    localStorage.removeItem("user");
  },

  isLoggedIn() {
    return !!localStorage.getItem("user");
  },
};
