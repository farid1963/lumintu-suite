import {
  NextRequest,
  NextResponse,
} from "next/server";

import {
  rateLimit,
} from "@/lib/rate-limit";

export function securityMiddleware(
  request: NextRequest
) {
  const ip =
    request.headers.get(
      "x-forwarded-for"
    ) ||
    "unknown";

  const allowed =
    rateLimit(
      ip,
      120,
      60000
    );

  if (!allowed) {
    return NextResponse.json(
      {
        success: false,
        message:
          "Too many requests",
      },
      {
        status: 429,
      }
    );
  }

  return null;
}