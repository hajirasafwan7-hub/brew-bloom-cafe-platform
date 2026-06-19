import { NextResponse } from "next/server";
import { env } from "@/lib/env";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");

  try {
    const url = new URL(`${env.NEXT_PUBLIC_API_URL}/menu`);
    if (category) url.searchParams.set("category", category);

    const res = await fetch(url.toString(), { next: { revalidate: 60 } });
    if (!res.ok) throw new Error("API error");

    const data = await res.json();
    return NextResponse.json(data);
  } catch {
    const { menuItems } = await import("@/lib/data/seed");
    const filtered =
      category && category !== "All"
        ? menuItems.filter(
            (i) => i.category === category || i.tags.includes(category),
          )
        : menuItems;
    return NextResponse.json(filtered);
  }
}
