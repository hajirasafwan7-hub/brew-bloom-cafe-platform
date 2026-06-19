import { Injectable, Logger } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { Resend } from "resend";

@Injectable()
export class NotificationsService {
  private readonly logger = new Logger(NotificationsService.name);
  private resend: Resend | null = null;
  private fromEmail: string;

  constructor(private config: ConfigService) {
    const apiKey = this.config.get<string>("RESEND_API_KEY");
    this.fromEmail =
      this.config.get<string>("RESEND_FROM_EMAIL") ?? "hello@brewandbloom.com";
    if (apiKey && apiKey !== "re_xxx") {
      this.resend = new Resend(apiKey);
    }
  }

  async sendReservationConfirmation(
    email: string,
    name: string,
    date: Date,
    partySize: number,
  ) {
    const subject = "Your Brew & Bloom reservation is confirmed";
    const body = `Hi ${name},\n\nYour table for ${partySize} on ${date.toLocaleString()} is confirmed.\n\nSee you soon!\nBrew & Bloom`;

    return this.send(email, subject, body);
  }

  async sendOrderConfirmation(orderId: string, total: number) {
    const subject = "Order confirmed — Brew & Bloom";
    const body = `Your order #${orderId.slice(-8)} for $${total.toFixed(2)} has been confirmed. We're preparing it now.`;

    this.logger.log(`Order confirmation: ${orderId}`);
    return this.send("customer@example.com", subject, body);
  }

  private async send(to: string, subject: string, text: string) {
    if (!this.resend) {
      this.logger.log(`[Email mock] To: ${to} | ${subject}`);
      return { id: "mock" };
    }

    return this.resend.emails.send({
      from: this.fromEmail,
      to,
      subject,
      text,
    });
  }
}
