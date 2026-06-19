import Link from "next/link";
import { CartSummary } from "@/components/sections/CartSummary";
import { Container } from "@/components/layout/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "Cart",
  description: "Review your cart items and proceed to checkout for delivery or pickup.",
  path: "/cart",
});

export default function CartPage() {
  return (
    <>
      <JsonLd data={{ "@type": "WebPage", name: "Cart" }} />
      <Container className="py-section-gap">
        <div className="flex flex-col gap-stack-lg lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="font-sans text-label-md font-semibold uppercase tracking-widest text-tertiary">
              Cart
            </p>
            <h1 className="mt-stack-sm font-display text-display-lg font-bold text-on-surface">
              Your Shopping Cart
            </h1>
            <p className="mt-stack-md max-w-2xl font-sans text-body-lg text-on-surface-variant">
              Review your selections, update quantities, and continue to checkout when ready.
            </p>
          </div>
          <Link href="/order" className="w-full lg:w-auto">
            <button className="rounded-full bg-primary px-6 py-3 font-sans text-label-md font-semibold text-primary-foreground transition-colors hover:bg-primary-container hover-lift w-full text-center">
              Go to Checkout
            </button>
          </Link>
        </div>
        <div className="mt-stack-lg">
          <CartSummary />
        </div>
      </Container>
    </>
  );
}
