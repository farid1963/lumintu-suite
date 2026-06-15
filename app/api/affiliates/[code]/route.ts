import { NextRequest, NextResponse } from "next/server";
import { affiliateService } from "@/lib/affiliate-service";

type RouteContext = {
  params: Promise<{
    code: string;
  }>;
};

export async function GET(
  request: NextRequest,
  context: RouteContext
) {
  try {
    const { code } =
      await context.params;

    const affiliate =
      affiliateService.getAffiliateByCode(
        code
      );

    if (!affiliate) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Affiliate not found",
        },
        {
          status: 404,
        }
      );
    }

    return NextResponse.json(
      affiliate
    );
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message:
          "Internal Server Error",
      },
      {
        status: 500,
      }
    );
  }
}