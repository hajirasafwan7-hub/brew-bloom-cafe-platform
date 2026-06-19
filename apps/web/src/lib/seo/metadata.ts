import type { Metadata } from "next";
import { env } from "@/lib/env";

export const siteConfig = {
  name: "Brew & Bloom",
  tagline: "Slow Living Café",
  description:
    "A Seoul-inspired café experience blending curated warmth with Scandinavian minimalism. Seasonal drinks, loyalty rewards, and a Pinterest-worthy mood board.",
  url: env.NEXT_PUBLIC_SITE_URL,
  locale: "en_US",
  address: {
    street: "42 Bloom Lane",
    city: "Seoul District",
    region: "CA",
    postalCode: "90210",
    country: "US",
  },
  phone: "+1 (555) 123-4567",
  email: "hello@brewandbloom.com",
  hours: [
    { day: "Monday", opens: "07:00", closes: "20:00" },
    { day: "Tuesday", opens: "07:00", closes: "20:00" },
    { day: "Wednesday", opens: "07:00", closes: "20:00" },
    { day: "Thursday", opens: "07:00", closes: "21:00" },
    { day: "Friday", opens: "07:00", closes: "22:00" },
    { day: "Saturday", opens: "08:00", closes: "22:00" },
    { day: "Sunday", opens: "08:00", closes: "19:00" },
  ],
  socialImage: `${env.NEXT_PUBLIC_SITE_URL}/og-image.jpg`,
};

export function createMetadata({
  title,
  description,
  path = "",
  noIndex = false,
}: {
  title?: string;
  description?: string;
  path?: string;
  noIndex?: boolean;
}): Metadata {
  const pageTitle = title
    ? `${title} | ${siteConfig.name}`
    : `${siteConfig.name} | ${siteConfig.tagline}`;
  const pageDescription = description ?? siteConfig.description;
  const canonical = `${siteConfig.url}${path}`;

  return {
    title: pageTitle,
    description: pageDescription,
    metadataBase: new URL(siteConfig.url),
    alternates: { canonical },
    openGraph: {
      type: "website",
      locale: siteConfig.locale,
      url: canonical,
      siteName: siteConfig.name,
      title: pageTitle,
      description: pageDescription,
      images: [{ url: siteConfig.socialImage, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: pageDescription,
      images: [siteConfig.socialImage],
    },
    robots: noIndex ? { index: false, follow: false } : { index: true, follow: true },
    other: {
      "theme-color": "#455538",
    },
  };
}
