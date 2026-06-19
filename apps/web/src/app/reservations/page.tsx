import { Container } from "@/components/layout/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { ReservationForm } from "@/components/sections/ReservationForm";
import { Card } from "@/components/ui/Card";
import { createMetadata } from "@/lib/seo/metadata";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";

export const metadata = createMetadata({
  title: "Reservations",
  description:
    "Reserve a table at Brew & Bloom. Intimate seating for slow conversations and seasonal tastings.",
  path: "/reservations",
});

export default function ReservationsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Reservations", path: "/reservations" },
        ])}
      />
      <Container narrow className="py-section-gap">
        <h1 className="font-display text-display-lg font-bold text-on-surface">
          Reserve a Table
        </h1>
        <p className="mt-stack-md font-sans text-body-lg text-on-surface-variant">
          Book your spot for weekend brunch or an evening ceramic pour over
          ritual. Parties up to 12.
        </p>
        <Card className="mt-stack-lg">
          <ReservationForm />
        </Card>
      </Container>
    </>
  );
}
