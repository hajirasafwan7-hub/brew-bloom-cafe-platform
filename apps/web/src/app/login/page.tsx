"use client";

import type { FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Container } from "@/components/layout/Container";
import { useAuth } from "@/context/AuthContext";

export default function LoginPage() {
  const router = useRouter();
  const { login, isLoading, error: authError } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    try {
      await login(email, password);
      router.push("/");
    } catch {
      setError(authError ?? "Unable to sign in. Please check your credentials.");
    }
  };

  return (
    <Container className="min-h-screen py-section-gap flex items-center justify-center">
      <div className="w-full max-w-xl rounded-3xl border border-outline-variant/50 bg-surface-container p-10 shadow-floating">
        <div className="mb-stack-lg text-center">
          <p className="font-sans text-label-md font-semibold uppercase tracking-[0.24em] text-tertiary">Welcome back</p>
          <h1 className="mt-stack-sm font-display text-display-sm text-on-surface">
            Login to Brew & Bloom
          </h1>
          <p className="mt-stack-sm font-sans text-body-md text-on-surface-variant">
            Access curated drinks, your cart, and order history.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-stack-lg">
          <Input
            label="Email address"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
            placeholder="you@example.com"
          />
          <Input
            label="Password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
            placeholder="Enter your password"
          />
          {error && <p className="text-label-sm text-error">{error}</p>}
          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? "Signing in..." : "Sign in"}
          </Button>
        </form>

        <p className="mt-stack-lg text-center font-sans text-body-sm text-on-surface-variant">
          New to Brew & Bloom? <Link href="/signup" className="text-primary underline">Create an account</Link>
        </p>
      </div>
    </Container>
  );
}
