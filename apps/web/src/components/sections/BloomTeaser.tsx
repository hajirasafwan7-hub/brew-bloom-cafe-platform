import Link from "next/link";
import { BloomIndicator } from "@/components/ui/BloomIndicator";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/layout/Container";
import { loyaltyData } from "@/lib/data/seed";

export function BloomTeaser() {
  return (
    <section aria-labelledby="bloom-teaser-heading" className="py-section-gap">
      <Container>
        <Card elevated className="grid gap-gutter md:grid-cols-2 md:items-center">
          <div>
            <p className="font-sans text-label-md font-semibold uppercase tracking-widest text-tertiary">
              Bloom Rewards
            </p>
            <h2
              id="bloom-teaser-heading"
              className="mt-stack-sm font-display text-headline-md text-on-surface"
            >
              Watch your loyalty grow
            </h2>
            <p className="mt-stack-md font-sans text-body-md text-on-surface-variant">
              Earn points with every order. The Bloom Indicator tracks your
              progress toward free drinks and exclusive seasonal tastings.
            </p>
            <Link href="/bloom" className="mt-stack-lg inline-block">
              <Button variant="secondary">View Rewards</Button>
            </Link>
          </div>
          <div>
            <p className="mb-stack-md font-sans text-label-md text-on-surface-variant">
              Current tier: <strong className="text-primary">{loyaltyData.tier}</strong>{" "}
              &rarr; {loyaltyData.nextTier}
            </p>
            <BloomIndicator
              value={loyaltyData.points}
              max={loyaltyData.nextRewardAt}
            />
          </div>
        </Card>
      </Container>
    </section>
  );
}
