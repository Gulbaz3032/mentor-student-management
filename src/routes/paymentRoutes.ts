import { Router } from "express";
import { createPaymentIntent, stripeWebhook } from "../controllers/paymentController";

const router = Router();

// ✅ Payment intent route
router.post("/create-payment-intent", createPaymentIntent);

// ✅ Webhook route (use raw body for stripe signature verification)
router.post("/webhook", stripeWebhook);

export default router;
