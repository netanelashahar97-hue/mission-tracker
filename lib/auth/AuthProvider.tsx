"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/client";

interface AuthState {
  user: User | null;
  loading: boolean;
}

const AuthContext = createContext<AuthState>({ user: null, loading: true });

/**
 * Wraps the app and exposes the current Supabase user via useUser().
 *
 * Note: this provider does NOT call signInAnonymously() itself. That
 * happens in proxy.ts, server-side, on the visitor's very first request —
 * before any page renders. Doing it there (rather than here, client-side,
 * after mount) avoids a logged-out flash and keeps the session cookie as
 * the single source of truth instead of racing two sign-in attempts.
 * This component just reads whatever session proxy.ts already established.
 */
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const supabase = createClient();

    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user);
      setLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  return <AuthContext.Provider value={{ user, loading }}>{children}</AuthContext.Provider>;
}

export function useUser(): AuthState {
  return useContext(AuthContext);
}
