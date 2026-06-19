"use client";

import { useEffect, useMemo, useState } from "react";
import { Card } from "@/components/ui/Card";
import { useAuth } from "@/context/AuthContext";
import { apiFetch } from "@/lib/api/client";

interface OrderHistoryItem {
  id: string;
  createdAt: string;
  customerName: string;
  address: string;
  city: string;
  postalCode: string;
  total: number;
  lineItems: Array<{
    quantity: number;
    menuItem: { name: string; price: number };
  }>;
}

export function OrderHistory() {
  const { token } = useAuth();
  const [orders, setOrders] = useState<OrderHistoryItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!token) return;

    const fetchOrders = async () => {
      setIsLoading(true);
      try {
        const data = await apiFetch<OrderHistoryItem[]>("/orders/me", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setOrders(data);
      } catch (err) {
        if (err instanceof Error) setError(err.message);
        else setError("Unable to load your orders.");
      } finally {
        setIsLoading(false);
      }
    };

    void fetchOrders();
  }, [token]);

  const sortedOrders = useMemo(
    () => [...orders].sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1)),
    [orders],
  );

  if (isLoading) {
    return (
      <Card className="p-12 text-center">
        <p className="font-sans text-label-md font-semibold uppercase tracking-widest text-tertiary">
          Loading orders
        </p>
        <h2 className="mt-stack-sm font-display text-display-sm font-bold text-on-surface">
          Please wait while we load your order history.
        </h2>
      </Card>
    );
  }

  if (error || sortedOrders.length === 0) {
    return (
      <Card className="p-12 text-center">
        <p className="font-sans text-label-md font-semibold uppercase tracking-widest text-tertiary">
          {error ? "Unable to load orders" : "No orders yet"}
        </p>
        <h2 className="mt-stack-sm font-display text-display-sm font-bold text-on-surface">
          {error
            ? "Something went wrong while loading your orders."
            : "You have not placed any orders yet."}
        </h2>
        <p className="mt-stack-md font-sans text-body-md text-on-surface-variant">
          {error
            ? "Please refresh the page or sign in again." 
            : "Add items to your cart and place an order to see the details here."}
        </p>
      </Card>
    );
  }

  return (
    <div className="space-y-stack-lg">
      {sortedOrders.map((order) => (
        <Card key={order.id} className="space-y-stack-lg p-6">
          <div className="flex flex-col gap-stack-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-sans text-label-sm uppercase tracking-[0.24em] text-tertiary">
                Order placed
              </p>
              <p className="mt-stack-xs font-display text-headline-sm text-on-surface">
                {new Date(order.createdAt).toLocaleString()}
              </p>
            </div>
            <div className="rounded-full bg-surface-container px-4 py-2 font-sans text-label-sm text-on-surface-variant">
              {order.lineItems.length} items · ${order.total.toFixed(2)}
            </div>
          </div>
          <div className="grid gap-stack-sm sm:grid-cols-2">
            <div>
              <p className="font-sans text-label-sm text-on-surface-variant">Customer</p>
              <p className="font-sans text-body-md text-on-surface">{order.customerName}</p>
            </div>
            <div>
              <p className="font-sans text-label-sm text-on-surface-variant">Address</p>
              <p className="font-sans text-body-md text-on-surface">
                {order.address}, {order.city} {order.postalCode}
              </p>
            </div>
          </div>
          <div className="space-y-stack-sm border-t border-outline-variant/30 pt-stack-lg">
            {order.lineItems.map((lineItem, index) => (
              <div key={index} className="flex items-center justify-between">
                <p className="font-sans text-body-md text-on-surface">{lineItem.menuItem.name}</p>
                <p className="font-sans text-body-md text-secondary">
                  {lineItem.quantity} x ${lineItem.menuItem.price.toFixed(2)}
                </p>
              </div>
            ))}
          </div>
        </Card>
      ))}
    </div>
  );
}
