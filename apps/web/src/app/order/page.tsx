"use client";

import { useMemo } from "react";
import { useRouter } from "next/navigation";
import { OrderSummary } from "@/components/sections/OrderSummary";
import { OrderCheckout } from "@/components/sections/OrderCheckout";
import { useCart } from "@/context/CartContext";
import { Container } from "@/components/layout/Container";
import { JsonLd } from "@/components/seo/JsonLd";

export default function OrderPage() {
  const { items, subtotal, total } = useCart();
  const router = useRouter();
  const hasItems = items.length > 0;

  const orderContent = useMemo(
    () => <OrderSummary items={items} subtotal={subtotal} total={total} />,
    [items, subtotal, total],
  );

  if (!hasItems) {
    return (
      <Container className="py-section-gap">
        <div className="rounded-3xl border border-outline-variant/30 bg-surface-container p-12 text-center shadow-card">
          <p className="font-sans text-label-md font-semibold uppercase tracking-widest text-tertiary">
            Your cart is empty
          </p>
          <h1 className="mt-stack-md font-display text-display-sm font-bold text-on-surface">
            Add something delicious before checkout.
          </h1>
          <p className="mt-stack-md font-sans text-body-lg text-on-surface-variant">
            Browse our menu and add your favorites to the cart.
          </p>
          <button
            type="button"
            onClick={() => router.push("/menu")}
            className="mt-stack-lg rounded-full bg-primary px-6 py-3 font-sans text-label-md font-semibold text-primary-foreground transition-colors hover:bg-primary-container hover-lift"
          >
            Browse Menu
          </button>
        </div>
      </Container>
    );
  }

  return (
    <>
      <JsonLd data={{ "@type": "WebPage", name: "Order Checkout" }} />
      <Container className="py-section-gap">
        <div className="grid gap-gutter lg:grid-cols-[1.5fr_1fr]">
          <div>
            <p className="font-sans text-label-md font-semibold uppercase tracking-widest text-tertiary">
              Checkout
            </p>
            <h1 className="mt-stack-sm font-display text-display-lg font-bold text-on-surface">
              Delivery details
            </h1>
            <p className="mt-stack-md max-w-2xl font-sans text-body-lg text-on-surface-variant">
              Complete the form below to place your order and enjoy our seasonal drinks at home.
            </p>
            <div className="mt-stack-lg">{orderContent}</div>
          </div>
          <div className="space-y-stack-lg">
            <OrderCheckout
              items={items}
              onOrderPlaced={() => router.push("/orders")}
            />
          </div>
        </div>
      </Container>
    </>
  );
}
