"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

const KEY = "chetan-tasks-user";
const ALLOWED_EMAIL = "chetan@gmail.com";
const ALLOWED_PASSWORD = "chetan@123";

interface AuthContextValue {
  user: string | null;
  ready: boolean;
  login: (email: string, password: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

/**
 * Demo authentication only. Credentials are client-side and must not be used
 * as production authentication.
 */
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const savedUser = localStorage.getItem(KEY);
      if (savedUser === ALLOWED_EMAIL) {
        setUser(savedUser);
      } else if (savedUser) {
        localStorage.removeItem(KEY);
      }
    } catch {
      /* storage unavailable */
    }
    setReady(true);
  }, []);

  const login = useCallback((email: string, password: string) => {
    if (email.trim().toLowerCase() !== ALLOWED_EMAIL || password !== ALLOWED_PASSWORD) {
      return false;
    }

    setUser(ALLOWED_EMAIL);
    try {
      localStorage.setItem(KEY, ALLOWED_EMAIL);
    } catch {
      /* storage unavailable */
    }
    return true;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    try {
      localStorage.removeItem(KEY);
    } catch {
      /* storage unavailable */
    }
  }, []);

  const value = useMemo(() => ({ user, ready, login, logout }), [user, ready, login, logout]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
