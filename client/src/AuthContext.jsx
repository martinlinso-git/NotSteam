import { createContext, useContext, useEffect, useState } from "react";
import { api } from "./api.js";

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // On first load, if a token is saved, ask the server (which asks MongoDB) who we are.
  useEffect(() => {
    if (!localStorage.getItem("notsteam_token")) return setLoading(false);
    api("/auth/me")
      .then((d) => setUser(d.user))
      .catch(() => localStorage.removeItem("notsteam_token"))
      .finally(() => setLoading(false));
  }, []);

  async function authenticate(mode, form) {
    const data = await api(`/auth/${mode}`, { method: "POST", body: form });
    localStorage.setItem("notsteam_token", data.token);
    setUser(data.user);
  }

  const login = (form) => authenticate("login", form);
  const register = (form) => authenticate("register", form);
  const logout = () => {
    localStorage.removeItem("notsteam_token");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
