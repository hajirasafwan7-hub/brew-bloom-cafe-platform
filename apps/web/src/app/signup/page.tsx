"use client";

import type { FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Container } from "@/components/layout/Container";
import { useAuth } from "@/context/AuthContext";

export default function SignupPage() {
  const router = useRouter();
  const { register, isLoading, error: authError } = useAuth();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (!firstName || !lastName || !email || !password) {
      setError("Please complete every field before submitting.");
      return;
    }

    try {
      await register(email, password, firstName, lastName);
      router.push("/");
    } catch {
      setError(authError ?? "Unable to create your account. Please try again.");
    }
  };

  return (
    <Container className="min-h-screen py-section-gap flex items-center justify-center">
      <div className="w-full max-w-xl rounded-3xl border border-outline-variant/50 bg-surface-container p-10 shadow-floating">
        <div className="mb-stack-lg text-center">
          <p className="font-sans text-label-md font-semibold uppercase tracking-[0.24em] text-tertiary">
            Join Brew & Bloom
          </p>
          <h1 className="mt-stack-sm font-display text-display-sm text-on-surface">
            Create your account
          </h1>
          <p className="mt-stack-sm font-sans text-body-md text-on-surface-variant">
            Register to save your cart, track orders, and unlock loyalty rewards.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-stack-lg">
          <div className="grid gap-stack-lg sm:grid-cols-2">
            <Input
              label="First name"
              value={firstName}
              onChange={(event) => setFirstName(event.target.value)}
              required
              placeholder="Jane"
            />
            <Input
              label="Last name"
              value={lastName}
              onChange={(event) => setLastName(event.target.value)}
              required
              placeholder="Doe"
            />
          </div>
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
            placeholder="Create a secure password"
          />
          {(error || authError) && (
            <p className="text-label-sm text-error">{error || authError}</p>
          )}
          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? "Creating account..." : "Sign up"}
          </Button>
        </form>

        <p className="mt-stack-lg text-center font-sans text-body-sm text-on-surface-variant">
          Already have an account? <Link href="/login" className="text-primary underline">Sign in</Link>
        </p>
      </div>
    </Container>
  );
}
