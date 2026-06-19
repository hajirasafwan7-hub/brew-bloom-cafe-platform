import { OrderHistory } from "@/components/sections/OrderHistory";
import { Container } from "@/components/layout/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "Orders",
  description: "View your previous Brew & Bloom orders and order details.",
  path: "/orders",
});

export default function OrdersPage() {
  return (
    <>
      <JsonLd data={{ "@type": "WebPage", name: "Orders" }} />
      <Container className="py-section-gap">
        <p className="font-sans text-label-md font-semibold uppercase tracking-widest text-tertiary">
          Your Orders
        </p>
        <h1 className="mt-stack-sm font-display text-display-lg font-bold text-on-surface">
          Order History
        </h1>
        <p className="mt-stack-md max-w-2xl font-sans text-body-lg text-on-surface-variant">
          Completed orders are saved here so you can revisit the details anytime.
        </p>
        <div className="mt-stack-lg">
          <OrderHistory />
        </div>
      </Container>
    </>
  );
}
