import { NextResponse } from "next/server";
import { env } from "@/lib/env";

export async function GET() {
  try {
    const res = await fetch(`${env.NEXT_PUBLIC_API_URL}/mood-board`, {
      next: { revalidate: 300 },
    });
    if (!res.ok) throw new Error("API error");
    return NextResponse.json(await res.json());
  } catch {
    const { moodBoardPosts } = await import("@/lib/data/seed");
    return NextResponse.json(moodBoardPosts);
  }
}
