
import { Request, Response } from "express";
import PaymentService from "../services/paymentService";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string, {
  apiVersion: "2024-06-20" as any,
});

// ✅ Create payment intent
export const createPaymentIntent = async (req: Request, res: Response) => {
  try {
    const { enrollmentId } = req.body;

    if (!enrollmentId) {
      return res.status(400).json({ message: "enrollmentId is required" });
    }

    const clientSecret = await PaymentService.createPaymentIntent(enrollmentId);

    return res.status(200).json({
      message: "Payment intent created",
      clientSecret,
    });
  } catch (error: any) {
    console.error("Failed to create payment intent:", error);
    return res.status(500).json({ message: error.message });
  }
};

export const stripeWebhook = async (req: Request, res: Response) => {
  const sig = req.headers["stripe-signature"] as string;

  try {
    const event = stripe.webhooks.constructEvent(
      req.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET as string
    );

    await PaymentService.handleWebhook(event);

    res.json({ received: true });
  } catch (err: any) {
    console.error("Webhook Error:", err.message);
    res.status(400).send(`Webhook Error: ${err.message}`);
  }
};
