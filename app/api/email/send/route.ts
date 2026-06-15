import {
  sendEmail,
} from "@/lib/email";

export async function POST(
  request: Request
) {
  try {
    const body =
      await request.json();

    await sendEmail({
      to: body.to,
      subject:
        body.subject,
      html:
        body.html,
    });

    return Response.json({
      success: true,
    });
  } catch (error) {
    console.error(error);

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