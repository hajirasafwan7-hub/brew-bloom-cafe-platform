import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { BloomTeaser } from "@/components/sections/BloomTeaser";
import { HeroSection } from "@/components/sections/HeroSection";
import { MenuGrid } from "@/components/sections/MenuGrid";
import { MoodBoardGallery } from "@/components/sections/MoodBoardGallery";
import { Button } from "@/components/ui/Button";

export default function HomePage() {
  return (
    <>
      <HeroSection />

      <section aria-labelledby="featured-menu" className="py-section-gap">
        <Container>
          <h2
            id="featured-menu"
            className="mb-stack-lg font-display text-headline-md text-on-surface"
          >
            Seasonal favorites
          </h2>
          <MenuGrid showFilters={false} limit={3} />
          <div className="mt-stack-lg text-center">
            <Link href="/menu">
              <Button variant="secondary">View Full Menu</Button>
            </Link>
          </div>
        </Container>
      </section>

      <BloomTeaser />

      <section aria-labelledby="mood-board-preview" className="py-section-gap">
        <Container>
          <h2
            id="mood-board-preview"
            className="mb-stack-lg font-display text-headline-md text-on-surface"
          >
            The Mood Board
          </h2>
          <p className="mb-stack-lg max-w-2xl font-sans text-body-md text-on-surface-variant">
            A Pinterest-worthy gallery of café moments — sunlit corners, ceramic
            rituals, and bloom-worthy pours.
          </p>
          <MoodBoardGallery limit={4} />
          <div className="mt-stack-lg text-center">
            <Link href="/mood-board">
              <Button variant="ghost">See Full Gallery</Button>
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
