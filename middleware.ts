import {
  NextRequest,
  NextResponse,
} from "next/server";

import jwt from "jsonwebtoken";

const JWT_SECRET =
  process.env.JWT_SECRET ||
  "lumintu-secret";

function getRole(
  token?: string
) {
  try {
    if (!token) {
      return null;
    }

    const payload =
      jwt.verify(
        token,
        JWT_SECRET
      ) as any;

    return payload.role;
  } catch {
    return null;
  }
}

export function middleware(
  request: NextRequest
) {
  const pathname =
    request.nextUrl.pathname;

  const token =
    request.cookies.get(
      "lumintu_token"
    )?.value;

  if (
    pathname.startsWith(
      "/dashboard"
    )
  ) {
    if (!token) {
      return NextResponse.redirect(
        new URL(
          "/login",
          request.url
        )
      );
    }

    const role =
      getRole(token);

    if (
      role !== "admin"
    ) {
      return NextResponse.redirect(
        new URL(
          "/unauthorized",
          request.url
        )
      );
    }
  }

  if (
    pathname.startsWith(
      "/vendor"
    )
  ) {
    if (!token) {
      return NextResponse.redirect(
        new URL(
          "/login",
          request.url
        )
      );
    }

    const role =
      getRole(token);

    if (
      role !== "vendor" &&
      role !== "admin"
    ) {
      return NextResponse.redirect(
        new URL(
          "/unauthorized",
          request.url
        )
      );
    }
  }

  if (
    pathname.startsWith(
      "/member"
    )
  ) {
    if (!token) {
      return NextResponse.redirect(
        new URL(
          "/login",
          request.url
        )
      );
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/vendor/:path*",
    "/member/:path*",
  ],
};