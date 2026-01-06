import Stripe from "stripe";
import enrollmentModel from "../models/enrollmentModel";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string, {
  apiVersion: "2024-06-20" as any,
});

class PaymentService {
  async createPaymentIntent(enrollmentId: string) {
    const enrollment = await enrollmentModel.findById(enrollmentId);
    if (!enrollment) {
      throw new Error("Enrolment not found");
    }

    if (!enrollment.amount) {
      throw new Error("No amount set for this enrolment");
    }

    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(enrollment.amount * 100), // in cents
      currency: "usd",
      metadata: {
        enrollmentId: enrollment._id.toString(),
        studentId: enrollment.student.toString(),
      },
    });

    return paymentIntent.client_secret;
  }


  async handleWebhook(event: Stripe.Event) {
    if(event.type === "payment_intent.succeeded") {
        const paymentIntent = event.data.object as Stripe.PaymentIntent;
        const enrollmentId = paymentIntent.metadata.enrollmentId;

        await enrollmentModel.findByIdAndUpdate(enrollmentId, {
            paymentStatus: "paid",
            transactionId: paymentIntent.id,
            paymentMethod: "stripe",
        });
    }

    if (event.type === "payment_intent.payment_failed") {
      const paymentIntent = event.data.object as Stripe.PaymentIntent;
      const enrollmentId = paymentIntent.metadata.enrollmentId;

      await enrollmentModel.findByIdAndUpdate(enrollmentId, {
        paymentStatus: "unpaid",
      });
    }

  }

}

export default new PaymentService();