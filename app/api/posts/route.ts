import { NextResponse } from "next/server";

export async function GET() {
  const items = [
    { id: 1, title: "Adaptive UI loads essential content first" },
    { id: 2, title: "Video quality changes with bandwidth" },
    { id: 3, title: "Cache reduces repeat network calls" },
  ];
  await new Promise((r) => setTimeout(r, 600));
  return NextResponse.json(items);
}