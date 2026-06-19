import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { Card } from "@/components/ui/Card";
import { createMetadata, siteConfig } from "@/lib/seo/metadata";
import { breadcrumbJsonLd, cafeJsonLd } from "@/lib/seo/json-ld";

export const metadata = createMetadata({
  title: "About",
  description:
    "The story behind Brew & Bloom — Seoul-inspired warmth, Scandinavian calm, and slow living rituals.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
      <JsonLd data={cafeJsonLd()} />
      <Container className="py-section-gap">
        <h1 className="font-display text-display-lg font-bold text-on-surface">
          Our Story
        </h1>
        <div className="mt-stack-lg grid items-center gap-gutter lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl shadow-card">
            <Image
              src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&h=600&fit=crop"
              alt="Barista crafting latte art in warm café lighting"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div>
            <p className="font-sans text-body-lg text-on-surface-variant">
              Brew & Bloom began as a dream to create a digital and physical space
              where design-conscious guests could slow down. We blend the curated
              warmth of Seoul-inspired cafés with Scandinavian functional clarity.
            </p>
            <p className="mt-stack-md font-sans text-body-lg text-on-surface-variant">
              Every surface feels touchable — matte ceramic, heavy-stock menus,
              and pillowy cards. Our baristas craft seasonal drinks while you
              watch your Bloom rewards grow.
            </p>
          </div>
        </div>

        <section aria-labelledby="hours-heading" className="mt-section-gap">
          <h2
            id="hours-heading"
            className="font-display text-headline-sm text-on-surface"
          >
            Hours
          </h2>
          <Card className="mt-stack-lg">
            <ul className="divide-y divide-outline-variant/30 font-sans text-body-md">
              {siteConfig.hours.map((h) => (
                <li
                  key={h.day}
                  className="flex justify-between py-stack-md text-on-surface-variant"
                >
                  <span>{h.day}</span>
                  <span>
                    {h.opens} – {h.closes}
                  </span>
                </li>
              ))}
            </ul>
          </Card>
        </section>
      </Container>
    </>
  );
}
