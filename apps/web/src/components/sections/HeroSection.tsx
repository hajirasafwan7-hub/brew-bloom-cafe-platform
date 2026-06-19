import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";

export function HeroSection() {
  return (
    <section aria-labelledby="hero-heading" className="py-section-gap">
      <Container>
        <div className="grid items-center gap-gutter lg:grid-cols-2">
          <div>
            <p className="font-sans text-label-md font-semibold uppercase tracking-widest text-tertiary">
              Slow Living Café
            </p>
            <h1
              id="hero-heading"
              className="mt-stack-md font-display text-display-lg font-bold text-on-surface"
            >
              Brew moments that bloom
            </h1>
            <p className="mt-stack-md max-w-xl font-sans text-body-lg text-on-surface-variant">
              Seoul-inspired warmth meets Scandinavian calm. Seasonal drinks,
              ceramic rituals, and a loyalty program that grows with every visit.
            </p>
            <div className="mt-stack-lg flex flex-wrap gap-stack-md">
              <Link href="/menu">
                <Button>Explore Menu</Button>
              </Link>
              <Link href="/bloom">
                <Button variant="secondary">Join Bloom Rewards</Button>
              </Link>
            </div>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-xl shadow-card lg:aspect-square">
            <Image
              src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800&h=800&fit=crop"
              alt="Sunlit café interior with warm cream tones and sage green plants"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
