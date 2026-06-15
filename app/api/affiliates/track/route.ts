import { NextRequest, NextResponse } from "next/server";
import { trackAffiliateVisit } from "@/lib/affiliate-tracker";

export async function POST(
  request: NextRequest
) {
  try {
    const body =
      await request.json();

    const {
      refCode,
      productId,
    } = body;

    if (!refCode) {
      return NextResponse.json(
        {
          success: false,
        },
        {
          status: 400,
        }
      );
    }

    const forwardedFor =
      request.headers.get(
        "x-forwarded-for"
      );

    const ip =
      forwardedFor
        ?.split(",")[0]
        ?.trim() ?? "";

    const affiliate =
      trackAffiliateVisit(
        refCode,
        productId,
        ip,
        request.headers.get(
          "user-agent"
        ) ?? ""
      );

    return NextResponse.json({
      success: !!affiliate,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
      },
      {
        status: 500,
      }
    );
  }
}