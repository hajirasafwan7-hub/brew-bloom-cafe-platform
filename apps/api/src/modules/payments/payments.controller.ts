import {
  Controller,
  Headers,
  Post,
  RawBodyRequest,
  Req,
  BadRequestException,
  Inject,
  forwardRef,
} from "@nestjs/common";
import { ApiExcludeEndpoint, ApiTags } from "@nestjs/swagger";
import { Request } from "express";
import { PrismaService } from "../../prisma/prisma.service";
import { OrdersService } from "../orders/orders.service";
import { NotificationsService } from "../notifications/notifications.service";
import { PaymentsService } from "./payments.service";

@ApiTags("payments")
@Controller("payments")
export class PaymentsController {
  constructor(
    private paymentsService: PaymentsService,
    @Inject(forwardRef(() => OrdersService))
    private ordersService: OrdersService,
    private notifications: NotificationsService,
    private prisma: PrismaService,
  ) {}

  @ApiExcludeEndpoint()
  @Post("webhook")
  async handleWebhook(
    @Req() req: RawBodyRequest<Request>,
    @Headers("stripe-signature") signature: string,
  ) {
    const rawBody = req.rawBody;
    if (!rawBody || !signature) {
      throw new BadRequestException("Missing webhook payload or signature");
    }

    const event = this.paymentsService.constructWebhookEvent(
      rawBody,
      signature,
    );
    if (!event) {
      throw new BadRequestException("Invalid webhook signature");
    }

    const existing = await this.prisma.webhookEvent.findUnique({
      where: { eventId: event.id },
    });
    if (existing) return { received: true, duplicate: true };

    await this.prisma.webhookEvent.create({
      data: {
        provider: "stripe",
        eventId: event.id,
        payload: event as object,
      },
    });

    if (event.type === "payment_intent.succeeded") {
      const paymentIntent = event.data.object as { id: string };
      const order = await this.ordersService.confirmPayment(paymentIntent.id);
      if (order) {
        await this.notifications.sendOrderConfirmation(
          order.id,
          Number(order.total),
        );
      }
    }

    return { received: true };
  }
}
