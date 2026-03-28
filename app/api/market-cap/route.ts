import { NextResponse } from "next/server";
import { CONTRACT_ADDRESS, PRE_LAUNCH } from "@/lib/config";

export async function GET() {
  if (PRE_LAUNCH || CONTRACT_ADDRESS === "TBA") {
    return NextResponse.json({
      marketCap: null,
      priceUsd: null,
      volume24h: null,
      priceChange24h: null,
    });
  }

  try {
    const res = await fetch(
      `https://api.dexscreener.com/latest/dex/tokens/${CONTRACT_ADDRESS}`,
      { next: { revalidate: 60 } }
    );

    if (!res.ok) {
      return NextResponse.json({ marketCap: null }, { status: 502 });
    }

    const data = await res.json();
    const pair = data.pairs?.[0];

    return NextResponse.json({
      marketCap: pair?.marketCap ?? null,
      priceUsd: pair?.priceUsd ?? null,
      volume24h: pair?.volume?.h24 ?? null,
      priceChange24h: pair?.priceChange?.h24 ?? null,
    });
  } catch {
    return NextResponse.json({ marketCap: null }, { status: 500 });
  }
}
