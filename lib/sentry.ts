export interface ErrorContext {
  userId?: string;
  route?: string;
  module?: string;
  metadata?: Record<string, any>;
}

const isProduction =
  process.env.NODE_ENV === "production";

export async function captureError(
  error: unknown,
  context?: ErrorContext
) {
  try {
    console.error(
      "[ERROR]",
      error,
      context
    );

    if (!isProduction) {
      return;
    }

    // Future Sentry SDK Integration
  } catch (err) {
    console.error(
      "[SENTRY_CAPTURE_ERROR]",
      err
    );
  }
}

export async function captureMessage(
  message: string,
  context?: ErrorContext
) {
  try {
    console.log(
      "[MESSAGE]",
      message,
      context
    );

    if (!isProduction) {
      return;
    }

    // Future Sentry SDK Integration
  } catch (err) {
    console.error(
      "[SENTRY_CAPTURE_MESSAGE]",
      err
    );
  }
}

export async function captureApiError(
  route: string,
  error: unknown
) {
  return captureError(error, {
    route,
    module: "api",
  });
}

export async function capturePaymentError(
  error: unknown,
  orderId?: string
) {
  return captureError(error, {
    module: "payment",
    metadata: {
      orderId,
    },
  });
}

export async function captureEmailError(
  error: unknown,
  email?: string
) {
  return captureError(error, {
    module: "email",
    metadata: {
      email,
    },
  });
}

export async function captureQueueError(
  queue: string,
  error: unknown
) {
  return captureError(error, {
    module: "queue",
    metadata: {
      queue,
    },
  });
}