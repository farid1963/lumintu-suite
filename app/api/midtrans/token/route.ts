import {
  createSnapTransaction,
} from "@/lib/midtrans";

export async function POST(
  request: Request
) {
  try {
    const body =
      await request.json();

    const result =
      await createSnapTransaction(
        {
          transaction_details:
            {
              order_id:
                body.orderId,

              gross_amount:
                body.amount,
            },

          customer_details:
            {
              first_name:
                body.customerName,

              email:
                body.customerEmail,
            },
        }
      );

    return Response.json({
      success: true,

      token:
        result.token,

      redirect_url:
        result.redirect_url,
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