"use client";

import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { useCart } from "@/context/CartContext";

export function CartSummary() {
  const { items, subtotal, total, updateQuantity, removeItem } = useCart();

  if (items.length === 0) {
    return (
      <Card className="p-10 text-center">
        <p className="font-sans text-label-md font-semibold uppercase tracking-widest text-tertiary">
          Your cart is empty
        </p>
        <h2 className="mt-stack-sm font-display text-display-sm font-bold text-on-surface">
          Add items from the menu to get started.
        </h2>
        <p className="mt-stack-md font-sans text-body-md text-on-surface-variant">
          Your cart will appear here once you add tasty drinks and snacks.
        </p>
        <Link href="/menu">
          <Button className="mt-stack-lg">Browse Menu</Button>
        </Link>
      </Card>
    );
  }

  return (
    <div className="space-y-stack-lg">
      <Card>
        <div className="flex flex-col gap-stack-md">
          {items.map((item) => (
            <div key={item.id} className="grid gap-stack-md rounded-3xl border border-outline-variant/30 p-6 sm:grid-cols-[1.5fr_1fr]">
              <div>
                <p className="font-display text-headline-sm text-on-surface">{item.name}</p>
                <p className="mt-stack-xs font-sans text-body-md text-on-surface-variant">
                  {item.description}
                </p>
                <div className="mt-stack-sm flex flex-wrap items-center gap-stack-sm">
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="rounded-full border border-outline-variant/40 bg-surface-container px-3 py-2 text-on-surface transition hover:bg-surface-container-high"
                  >
                    -
                  </button>
                  <span className="min-w-[2rem] text-center font-sans text-body-md">{item.quantity}</span>
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="rounded-full border border-outline-variant/40 bg-surface-container px-3 py-2 text-on-surface transition hover:bg-surface-container-high"
                  >
                    +
                  </button>
                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    className="rounded-full bg-error px-3 py-2 font-sans text-label-sm font-semibold text-error-foreground transition hover:bg-error-container"
                  >
                    Remove
                  </button>
                </div>
              </div>
              <div className="flex flex-col justify-between gap-stack-sm">
                <span className="font-sans text-body-lg font-semibold text-secondary">
                  ${(item.price * item.quantity).toFixed(2)}
                </span>
                <span className="text-label-sm text-on-surface-variant">${item.price.toFixed(2)} each</span>
              </div>
            </div>
          ))}
        </div>
      </Card>
      <Card>
        <div className="flex flex-col gap-stack-lg">
          <div className="flex justify-between font-sans text-body-md text-on-surface-variant">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between font-sans text-body-md text-on-surface-variant">
            <span>Delivery fee</span>
            <span>$2.50</span>
          </div>
          <div className="flex justify-between border-t border-outline-variant/30 pt-stack-sm font-semibold">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <Link href="/order">
            <Button className="w-full">Proceed to Checkout</Button>
          </Link>
        </div>
      </Card>
    </div>
  );
}
