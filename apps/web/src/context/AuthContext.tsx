"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { apiFetch } from "@/lib/api/client";
import { useLocalStorage } from "@/hooks/useLocalStorage";

interface AuthUser {
  email: string;
  userId: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  token: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (
    email: string,
    password: string,
    firstName: string,
    lastName: string,
  ) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
  error: string | null;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);
const AUTH_TOKEN_KEY = "brew-and-bloom-token";
const AUTH_USER_KEY = "brew-and-bloom-user";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useLocalStorage<string | null>(AUTH_TOKEN_KEY, null);
  const [user, setUser] = useLocalStorage<AuthUser | null>(AUTH_USER_KEY, null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setIsLoading(false);
  }, []);

  const handleAuthResponse = (data: {
    accessToken: string;
    userId: string;
    email: string;
  }) => {
    const authUser = { email: data.email, userId: data.userId };
    setToken(data.accessToken);
    setUser(authUser);
  };

  const login = useCallback(async (email: string, password: string) => {
    setError(null);
    setIsLoading(true);
    try {
      const data = await apiFetch<{
        accessToken: string;
        userId: string;
        email: string;
      }>(
        "/auth/login",
        {
          method: "POST",
          body: JSON.stringify({ email, password }),
        },
      );
      handleAuthResponse(data);
    } catch (err) {
      if (err instanceof Error) setError(err.message);
      else setError("Login failed. Please try again.");
      throw err;
      } finally {
        setIsLoading(false);
      }
  }, [handleAuthResponse, setError, setIsLoading]);

  const register = useCallback(
    async (
    email: string,
    password: string,
    firstName: string,
    lastName: string,
  ) => {
    setError(null);
    setIsLoading(true);
    try {
      const data = await apiFetch<{
        accessToken: string;
        userId: string;
        email: string;
      }>(
        "/auth/register",
        {
          method: "POST",
          body: JSON.stringify({ email, password, firstName, lastName }),
        },
      );
      handleAuthResponse(data);
    } catch (err) {
      if (err instanceof Error) setError(err.message);
      else setError("Registration failed. Please try again.");
      throw err;
      } finally {
        setIsLoading(false);
      }
  }, [handleAuthResponse, setError, setIsLoading]);

  const logout = useCallback(() => {
    setToken(null);
    setUser(null);
    setError(null);
  }, [setToken, setUser, setError]);

  const value = useMemo(
    () => ({ user, token, login, register, logout, isLoading, error }),
    [user, token, login, register, logout, isLoading, error],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return context;
}
