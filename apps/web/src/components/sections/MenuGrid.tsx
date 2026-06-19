"use client";

import Image from "next/image";
import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Chip } from "@/components/ui/Chip";
import { Button } from "@/components/ui/Button";
import { Grid } from "@/components/layout/Grid";
import { useCart } from "@/context/CartContext";
import {
  menuCategories,
  menuItems,
  type MenuCategory,
} from "@/lib/data/seed";

interface MenuGridProps {
  showFilters?: boolean;
  limit?: number;
}

export function MenuGrid({ showFilters = true, limit }: MenuGridProps) {
  const [active, setActive] = useState<MenuCategory>("All");
  const { addItem } = useCart();

  const filtered =
    active === "All"
      ? menuItems
      : menuItems.filter(
          (item) =>
            item.category === active || item.tags.includes(active),
        );

  const items = limit ? filtered.slice(0, limit) : filtered;

  return (
    <div>
      {showFilters && (
        <div
          role="group"
          aria-label="Filter menu by category"
          className="mb-stack-lg flex flex-wrap gap-stack-sm"
        >
          {menuCategories.map((cat) => (
            <Chip
              key={cat}
              active={active === cat}
              onClick={() => setActive(cat)}
            >
              {cat}
            </Chip>
          ))}
        </div>
      )}

      <Grid cols={3}>
        {items.map((item) => (
          <Card key={item.id} padding="sm" className="flex flex-col overflow-hidden p-0">
            <div className="relative aspect-[4/5] w-full">
              <Image
                src={item.image}
                alt={item.name}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col gap-stack-md p-6">
              <div>
                <h3 className="font-display text-headline-sm text-on-surface">
                  {item.name}
                </h3>
                <p className="mt-stack-sm font-sans text-body-md text-on-surface-variant">
                  {item.description}
                </p>
              </div>
              <div className="mt-auto flex flex-col gap-stack-sm">
                <p className="font-sans text-label-md font-semibold text-secondary">
                  ${item.price.toFixed(2)}
                </p>
                <Button type="button" onClick={() => addItem(item)}>
                  Add to Cart
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </Grid>
    </div>
  );
}
