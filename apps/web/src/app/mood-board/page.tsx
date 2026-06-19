import { Container } from "@/components/layout/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { MoodBoardGallery } from "@/components/sections/MoodBoardGallery";
import { createMetadata } from "@/lib/seo/metadata";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";

export const metadata = createMetadata({
  title: "Mood Board",
  description:
    "A masonry gallery of café moments — Instagram-inspired visuals from Brew & Bloom.",
  path: "/mood-board",
});

export default function MoodBoardPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Mood Board", path: "/mood-board" },
        ])}
      />
      <Container className="py-section-gap">
        <h1 className="font-display text-display-lg font-bold text-on-surface">
          The Mood Board
        </h1>
        <p className="mt-stack-md max-w-2xl font-sans text-body-lg text-on-surface-variant">
          Curated café moments synced from our Instagram. Pin-worthy visuals for
          slow living enthusiasts.
        </p>
        <div className="mt-stack-lg">
          <MoodBoardGallery />
        </div>
      </Container>
    </>
  );
}
