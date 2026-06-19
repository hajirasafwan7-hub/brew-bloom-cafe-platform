"use client";

import Link from "next/link";
import { useState } from "react";
import { IconButton } from "@/components/ui/IconButton";
import { MobileNav } from "@/components/layout/MobileNav";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/cart", label: "Cart" },
  { href: "/orders", label: "Orders" },
  { href: "/reservations", label: "Reservations" },
  { href: "/bloom", label: "Bloom" },
  { href: "/mood-board", label: "Mood Board" },
];

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, logout } = useAuth();
  const { itemCount } = useCart();

  return (
    <header className="sticky top-0 z-30 glass-nav">
      <div className="mx-auto flex max-w-content items-center justify-between px-margin-mobile py-4 md:px-margin-desktop">
        <Link
          href="/"
          className="font-display text-headline-sm text-primary transition-colors hover:text-primary-container"
        >
          Brew & Bloom
        </Link>

        <nav aria-label="Main navigation" className="hidden md:block">
          <ul className="flex items-center gap-stack-lg">
            {navLinks.map((link) => (
              <li key={link.href} className="relative">
                <Link
                  href={link.href}
                  className="font-sans text-label-md font-semibold tracking-wide text-on-surface-variant transition-colors hover:text-primary"
                >
                  {link.label}
                </Link>
                {link.href === "/cart" && itemCount > 0 ? (
                  <span className="absolute -right-4 top-0 inline-flex min-h-[1.5rem] min-w-[1.5rem] items-center justify-center rounded-full bg-primary px-2 text-[0.65rem] font-semibold text-primary-foreground">
                    {itemCount}
                  </span>
                ) : null}
              </li>
            ))}
            <li>
              <Link
                href="/contact"
                className="rounded-full bg-primary px-5 py-2 font-sans text-label-md font-semibold text-primary-foreground hover-lift"
              >
                Visit Us
              </Link>
            </li>
            <li>
              {user ? (
                <button
                  type="button"
                  onClick={logout}
                  className="rounded-full border border-outline-variant/60 bg-surface-container px-5 py-2 font-sans text-label-md font-semibold text-on-surface transition-colors hover:bg-surface-container-high"
                >
                  Sign out
                </button>
              ) : (
                <Link
                  href="/login"
                  className="rounded-full border border-outline-variant/60 bg-surface-container px-5 py-2 font-sans text-label-md font-semibold text-on-surface transition-colors hover:bg-surface-container-high"
                >
                  Sign in
                </Link>
              )}
            </li>
          </ul>
        </nav>

        <IconButton
          label="Open menu"
          className="md:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          onClick={() => setMobileOpen(true)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M4 7H20M4 12H20M4 17H20"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </IconButton>
      </div>

      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </header>
  );
}
