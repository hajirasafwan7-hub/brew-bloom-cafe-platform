import { Container } from "@/components/layout/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { BloomIndicator } from "@/components/ui/BloomIndicator";
import { Card } from "@/components/ui/Card";
import { createMetadata } from "@/lib/seo/metadata";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";
import { loyaltyData } from "@/lib/data/seed";

export const metadata = createMetadata({
  title: "Bloom Rewards",
  description:
    "Track your loyalty points and watch your Bloom Indicator grow with every visit.",
  path: "/bloom",
});

const tiers = [
  { name: "Seed", points: 0, perk: "Welcome drink on signup" },
  { name: "Sprout", points: 200, perk: "10% off seasonal drinks" },
  { name: "Petal", points: 500, perk: "Free pastry with any drink" },
  { name: "Bloom", points: 1000, perk: "Exclusive tasting events" },
];

export default function BloomPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Bloom Rewards", path: "/bloom" },
        ])}
      />
      <Container className="py-section-gap">
        <h1 className="font-display text-display-lg font-bold text-on-surface">
          Bloom Rewards
        </h1>
        <p className="mt-stack-md max-w-2xl font-sans text-body-lg text-on-surface-variant">
          Your loyalty grows like our seasonal menu. Earn points on every order
          and unlock bloom-worthy perks.
        </p>

        <Card elevated className="mt-stack-lg">
          <p className="font-sans text-label-md text-on-surface-variant">
            Current tier
          </p>
          <p className="mt-stack-sm font-display text-headline-md text-primary">
            {loyaltyData.tier}
          </p>
          <div className="mt-stack-lg">
            <BloomIndicator
              value={loyaltyData.points}
              max={loyaltyData.nextRewardAt}
              label="Progress to next reward"
            />
          </div>
        </Card>

        <section aria-labelledby="tiers-heading" className="mt-section-gap">
          <h2
            id="tiers-heading"
            className="font-display text-headline-sm text-on-surface"
          >
            Reward tiers
          </h2>
          <ul className="mt-stack-lg space-y-stack-md">
            {tiers.map((tier) => (
              <li key={tier.name}>
                <Card className="flex flex-col gap-stack-sm sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="font-display text-headline-sm text-on-surface">
                      {tier.name}
                    </h3>
                    <p className="font-sans text-body-md text-on-surface-variant">
                      {tier.perk}
                    </p>
                  </div>
                  <span className="font-sans text-label-md font-semibold text-tertiary">
                    {tier.points}+ pts
                  </span>
                </Card>
              </li>
            ))}
          </ul>
        </section>
      </Container>
    </>
  );
}
