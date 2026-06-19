import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import Stripe from "stripe";

@Injectable()
export class PaymentsService {
  private stripe: Stripe | null = null;

  constructor(private config: ConfigService) {
    const key = this.config.get<string>("STRIPE_SECRET_KEY");
    if (key && key !== "sk_test_xxx") {
      this.stripe = new Stripe(key, {
        apiVersion: "2025-02-24.acacia",
      });
    }
  }

  async createPaymentIntent(amount: number, orderId: string) {
    if (!this.stripe) {
      return {
        id: `pi_mock_${orderId}`,
        client_secret: `pi_mock_${orderId}_secret`,
      } as Stripe.PaymentIntent;
    }

    return this.stripe.paymentIntents.create({
      amount: Math.round(amount * 100),
      currency: "usd",
      metadata: { orderId },
      automatic_payment_methods: { enabled: true },
    });
  }

  constructWebhookEvent(payload: Buffer, signature: string) {
    if (!this.stripe) return null;
    const secret = this.config.get<string>("STRIPE_WEBHOOK_SECRET");
    if (!secret) return null;
    return this.stripe.webhooks.constructEvent(payload, signature, secret);
  }
}
