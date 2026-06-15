import { NextRequest } from "next/server";

export async function POST(
  request: NextRequest
) {
  try {
    const body =
      await request.json();

    console.log(
      "[MIDTRANS CALLBACK]",
      body
    );

    return Response.json({
      success: true,
    });
  } catch (error) {
    console.error(
      "[MIDTRANS CALLBACK ERROR]",
      error
    );

    return Response.json(
      {
        success: false,
      },
      {
        status: 500,
      }
    );
  }
}