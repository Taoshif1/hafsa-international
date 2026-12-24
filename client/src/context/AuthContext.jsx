import { createContext, useContext, useMemo, useState } from "react";
import { DEMO_LOGIN } from "../data/siteData";

const AuthContext = createContext(null);
const STORAGE_KEY = "hafsa-demo-user";

function readSavedUser() {
  try {
    const saved = sessionStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readSavedUser);
  const loading = false;

  function login({ email, password }) {
    const matches =
      email.trim().toLowerCase() === DEMO_LOGIN.email.toLowerCase() &&
      password === DEMO_LOGIN.password;

    if (!matches) {
      throw new Error(
        "Incorrect demo email or password. Check the credentials in src/data/siteData.js.",
      );
    }

    const nextUser = { name: DEMO_LOGIN.name, email: DEMO_LOGIN.email };
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(nextUser));
    setUser(nextUser);
    return nextUser;
  }

  function logout() {
    sessionStorage.removeItem(STORAGE_KEY);
    setUser(null);
  }

  const value = useMemo(() => ({ user, loading, login, logout }), [user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider.");
  return context;
}
