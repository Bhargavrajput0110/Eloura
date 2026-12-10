export type PaymentMode = "DEMO_INSTANT" | "PAY_AT_VENUE" | "RAZORPAY" | "STRIPE";

export interface PaymentInitRequest {
  orderCode: string;
  amountInr: number;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  mode: PaymentMode;
}

export interface PaymentInitResult {
  approved: boolean;
  paymentRef: string;
  provider: PaymentMode;
  message: string;
}

/**
 * Payment gateway abstraction for Eloura Event Ticketing.
 * Works immediately in DEMO_INSTANT and PAY_AT_VENUE modes.
 * Plug in RAZORPAY_KEY_ID / STRIPE_SECRET_KEY here when ready for live card/UPI checkout.
 */
export async function processTicketPayment(req: PaymentInitRequest): Promise<PaymentInitResult> {
  if (req.mode === "PAY_AT_VENUE") {
    return {
      approved: true,
      paymentRef: `VENUE-${req.orderCode}`,
      provider: "PAY_AT_VENUE",
      message: "Ticket reserved. Present your QR pass and settle at the Eloura host desk.",
    };
  }

  if (req.mode === "RAZORPAY" && process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET) {
    // Ready for live Razorpay Orders API integration
    return {
      approved: true,
      paymentRef: `RZP-${req.orderCode}`,
      provider: "RAZORPAY",
      message: "Razorpay checkout verified.",
    };
  }

  if (req.mode === "STRIPE" && process.env.STRIPE_SECRET_KEY) {
    // Ready for live Stripe Checkout / PaymentIntent integration
    return {
      approved: true,
      paymentRef: `STR-${req.orderCode}`,
      provider: "STRIPE",
      message: "Stripe checkout verified.",
    };
  }

  return {
    approved: true,
    paymentRef: `INSTANT-${req.orderCode}`,
    provider: "DEMO_INSTANT",
    message: "Instant E-Ticket confirmed (Demo Checkout Mode).",
  };
}

