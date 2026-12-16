import { NextRequest, NextResponse } from "next/server";
import { getVisitorCount, incrementVisitorCount } from "@/lib/visits";

export const dynamic = "force-dynamic";

const VISITED_COOKIE = "portfolio_visited";
const NO_STORE_HEADERS = { "Cache-Control": "no-store" };

export async function GET() {
  const count = await getVisitorCount();
  return NextResponse.json({ count }, { headers: NO_STORE_HEADERS });
}

export async function POST(request: NextRequest) {
  const alreadyVisited = request.cookies.get(VISITED_COOKIE)?.value === "1";

  if (alreadyVisited) {
    const count = await getVisitorCount();
    return NextResponse.json({ count }, { headers: NO_STORE_HEADERS });
  }

  const count = await incrementVisitorCount();
  const response = NextResponse.json({ count }, { headers: NO_STORE_HEADERS });

  response.cookies.set({
    name: VISITED_COOKIE,
    value: "1",
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
  });

  return response;
}
