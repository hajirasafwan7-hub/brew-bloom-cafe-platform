import { Container } from "@/components/layout/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { MenuGrid } from "@/components/sections/MenuGrid";
import { createMetadata } from "@/lib/seo/metadata";
import { breadcrumbJsonLd, menuJsonLd } from "@/lib/seo/json-ld";
import { menuItems } from "@/lib/data/seed";

export const metadata = createMetadata({
  title: "Menu",
  description:
    "Explore our seasonal drinks — matcha lattes, slow cold brew, and ceramic pour overs crafted for slow living.",
  path: "/menu",
});

export default function MenuPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Menu", path: "/menu" },
        ])}
      />
      <JsonLd data={menuJsonLd(menuItems)} />
      <Container className="py-section-gap">
        <h1 className="font-display text-display-lg font-bold text-on-surface">
          Our Menu
        </h1>
        <p className="mt-stack-md max-w-2xl font-sans text-body-lg text-on-surface-variant">
          Filter by category to find your perfect pour. All drinks served in
          hand-thrown ceramic ware.
        </p>
        <div className="mt-stack-lg">
          <MenuGrid />
        </div>
      </Container>
    </>
  );
}
