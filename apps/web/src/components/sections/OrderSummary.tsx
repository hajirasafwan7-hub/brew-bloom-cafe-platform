"use client";

import { type CartItem } from "@/context/CartContext";
import { Card } from "@/components/ui/Card";

interface OrderSummaryProps {
  items: CartItem[];
  subtotal: number;
  total: number;
}

export function OrderSummary({ items, subtotal, total }: OrderSummaryProps) {
  return (
    <div className="grid gap-gutter lg:grid-cols-[1.5fr_1fr]">
      <div>
        <Card>
          <div className="flex items-center justify-between">
            <h2 className="font-display text-headline-sm text-on-surface">Order summary</h2>
            <span className="rounded-full bg-surface-container px-3 py-1 font-sans text-label-sm text-on-surface-variant">
              {items.length} items
            </span>
          </div>
          <ul className="mt-stack-lg divide-y divide-outline-variant/30">
            {items.map((item) => (
              <li key={item.id} className="flex items-center justify-between py-stack-md">
                <div>
                  <p className="font-sans text-body-md font-semibold text-on-surface">{item.name}</p>
                  <p className="font-sans text-label-sm text-on-surface-variant">Qty {item.quantity}</p>
                </div>
                <span className="font-sans text-body-md text-secondary">
                  ${(item.price * item.quantity).toFixed(2)}
                </span>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="lg:sticky lg:top-24 lg:self-start">
        <Card elevated>
          <h2 className="font-display text-headline-sm text-on-surface">Payment summary</h2>
          <dl className="mt-stack-lg space-y-stack-sm font-sans text-body-md">
            <div className="flex justify-between">
              <dt className="text-on-surface-variant">Subtotal</dt>
              <dd>${subtotal.toFixed(2)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-on-surface-variant">Delivery fee</dt>
              <dd>$2.50</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-on-surface-variant">Tax</dt>
              <dd>${(total - subtotal - 2.5).toFixed(2)}</dd>
            </div>
            <div className="flex justify-between border-t border-outline-variant/30 pt-stack-sm font-semibold">
              <dt>Total</dt>
              <dd>${total.toFixed(2)}</dd>
            </div>
          </dl>
        </Card>
      </div>
    </div>
  );
}
