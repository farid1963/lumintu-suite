"use server";

import {
  updateOrderStatus,
} from "@/lib/order-service";

export async function setOrderStatus(
  orderId: number,
  status: string
) {
  updateOrderStatus(
    orderId,
    status
  );

  return {
    success: true,
  };
}