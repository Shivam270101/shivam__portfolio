import { NextRequest, NextResponse } from "next/server";
import {
  createSignedVisitorToken,
  getDedupWindowHours,
  getPortfolioVisits,
  hashVisitorId,
  recordPortfolioVisit,
  verifySignedVisitorToken,
  VisitorStoreError,
} from "@/lib/visits";

export const dynamic = "force-dynamic";

const VISITOR_COOKIE = "portfolio_vid";
const COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 365;
const NO_STORE_HEADERS = { "Cache-Control": "no-store, max-age=0" };

function errorResponse(error: unknown) {
  if (error instanceof VisitorStoreError) {
    return NextResponse.json(
      { error: error.message },
      { status: error.status, headers: NO_STORE_HEADERS },
    );
  }
  console.error("[visits] Unexpected API error:", error);
  return NextResponse.json(
    { error: "Visitor counter temporarily unavailable." },
    { status: 503, headers: NO_STORE_HEADERS },
  );
}

export async function GET() {
  try {
    const count = await getPortfolioVisits();
    return NextResponse.json(
      { count, windowHours: getDedupWindowHours() },
      { headers: NO_STORE_HEADERS },
    );
  } catch (error) {
    return errorResponse(error);
  }
}

export async function POST(request: NextRequest) {
  try {
    const windowHours = getDedupWindowHours();
    const existingToken = request.cookies.get(VISITOR_COOKIE)?.value;
    const verifiedId = verifySignedVisitorToken(existingToken);

    const issued = verifiedId
      ? { visitorId: verifiedId, token: existingToken! }
      : createSignedVisitorToken();

    const visitorHash = hashVisitorId(issued.visitorId);
    const { count, incremented } = await recordPortfolioVisit(
      visitorHash,
      windowHours,
    );

    const response = NextResponse.json(
      { count, incremented, windowHours },
      { headers: NO_STORE_HEADERS },
    );

    if (!verifiedId) {
      const isHttps =
        request.nextUrl.protocol === "https:" ||
        request.headers.get("x-forwarded-proto") === "https";

      response.cookies.set({
        name: VISITOR_COOKIE,
        value: issued.token,
        httpOnly: true,
        sameSite: "lax",
        secure: isHttps,
        path: "/",
        maxAge: COOKIE_MAX_AGE_SECONDS,
      });
    }

    return response;
  } catch (error) {
    return errorResponse(error);
  }
}
