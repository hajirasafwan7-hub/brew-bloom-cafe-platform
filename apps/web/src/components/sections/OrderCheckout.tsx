"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { useAuth } from "@/context/AuthContext";
import { useCart, type CartItem } from "@/context/CartContext";
import { apiFetch } from "@/lib/api/client";

interface OrderCheckoutProps {
  items: CartItem[];
  onOrderPlaced: (order: { id: string }) => void;
}

export function OrderCheckout({ items, onOrderPlaced }: OrderCheckoutProps) {
  const { clearCart } = useCart();
  const { token } = useAuth();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [pincode, setPincode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (!name || !phone || !address || !city || !pincode) {
      setError("Please complete all delivery details before placing your order.");
      return;
    }

    if (!token) {
      setError("Unable to place order without an active session.");
      return;
    }

    setIsSubmitting(true);

    try {
      const draft = await apiFetch<{ id: string }>(
        "/orders/draft/authenticated",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            items: items.map((item) => ({
              menuItemId: item.id,
              quantity: item.quantity,
            })),
            fulfillment: "DELIVERY",
            customerName: name,
            phone,
            address,
            city,
            postalCode: pincode,
          }),
        },
      );

      await apiFetch<{ orderId: string; clientSecret: string }>(
        "/orders/checkout",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ orderId: draft.id }),
        },
      );

      clearCart();
      onOrderPlaced({ id: draft.id });
    } catch (err) {
      if (err instanceof Error) setError(err.message);
      else setError("Unable to place order. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card elevated>
      <div className="space-y-stack-lg">
        <div>
          <h2 className="font-display text-headline-sm text-on-surface">Delivery details</h2>
          <p className="mt-stack-sm font-sans text-body-md text-on-surface-variant">
            Fill out your delivery information to complete this order.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-stack-lg">
          <Input
            label="Full name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Jane Doe"
            required
          />
          <Input
            label="Phone number"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            placeholder="010-1234-5678"
            required
          />
          <Input
            label="Street address"
            value={address}
            onChange={(event) => setAddress(event.target.value)}
            placeholder="123 Bloom Street"
            required
          />
          <Input
            label="City"
            value={city}
            onChange={(event) => setCity(event.target.value)}
            placeholder="Seoul District"
            required
          />
          <Input
            label="Pincode"
            value={pincode}
            onChange={(event) => setPincode(event.target.value)}
            placeholder="90210"
            required
          />
          {error && <p className="text-label-sm text-error">{error}</p>}
          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? "Placing order..." : "Place order"}
          </Button>
        </form>
      </div>
    </Card>
  );
}
