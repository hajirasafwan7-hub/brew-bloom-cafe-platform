import {
  BadRequestException,
  Inject,
  Injectable,
  NotFoundException,
  forwardRef,
} from "@nestjs/common";
import { FulfillmentType, OrderStatus } from "@prisma/client";
import { PrismaService } from "../../prisma/prisma.service";
import { MenuService } from "../menu/menu.service";
import { PaymentsService } from "../payments/payments.service";
import { LoyaltyService } from "../loyalty/loyalty.service";
import { CreateDraftOrderDto } from "./dto/orders.dto";

@Injectable()
export class OrdersService {
  constructor(
    private prisma: PrismaService,
    private menuService: MenuService,
    @Inject(forwardRef(() => PaymentsService))
    private paymentsService: PaymentsService,
    private loyaltyService: LoyaltyService,
  ) {}

  async createDraft(userId: string | null, dto: CreateDraftOrderDto) {
    let subtotal = 0;
    const lineData = [];

    for (const item of dto.items) {
      const menuItem = await this.menuService.findById(item.menuItemId);
      if (!menuItem || !menuItem.available) {
        throw new BadRequestException(`Item ${item.menuItemId} unavailable`);
      }
      const price = Number(menuItem.price);
      subtotal += price * item.quantity;
      lineData.push({
        menuItemId: item.menuItemId,
        quantity: item.quantity,
        unitPrice: price,
      });
    }

    const tax = Math.round(subtotal * 0.08 * 100) / 100;
    const total = subtotal + tax;

    return this.prisma.order.create({
      data: {
        userId: userId ?? undefined,
        status: OrderStatus.DRAFT,
        fulfillment: dto.fulfillment,
        customerName: dto.customerName,
        phone: dto.phone,
        address: dto.address,
        city: dto.city,
        postalCode: dto.postalCode,
        subtotal,
        tax,
        total,
        lineItems: { create: lineData },
        statusHistory: {
          create: { status: OrderStatus.DRAFT, note: "Order created" },
        },
      },
      include: { lineItems: { include: { menuItem: true } } },
    });
  }

  async checkout(orderId: string, userId?: string) {
    const order = await this.prisma.order.findUnique({
      where: { id: orderId },
      include: { lineItems: true },
    });
    if (!order) throw new NotFoundException("Order not found");
    if (order.status !== OrderStatus.DRAFT) {
      throw new BadRequestException("Order already processed");
    }

    const paymentIntent = await this.paymentsService.createPaymentIntent(
      Number(order.total),
      orderId,
    );

    await this.prisma.order.update({
      where: { id: orderId },
      data: {
        status: OrderStatus.PENDING_PAYMENT,
        stripePaymentId: paymentIntent.id,
        statusHistory: {
          create: {
            status: OrderStatus.PENDING_PAYMENT,
            note: "Awaiting payment",
          },
        },
      },
    });

    if (paymentIntent.id.startsWith("pi_mock_")) {
      await this.confirmPayment(paymentIntent.id);
    }

    return {
      orderId,
      clientSecret: paymentIntent.client_secret,
      userId,
    };
  }

  async findOneForUser(orderId: string, userId: string) {
    return this.prisma.order.findFirst({
      where: { id: orderId, userId },
      include: { lineItems: { include: { menuItem: true } } },
    });
  }

  async confirmPayment(stripePaymentId: string) {
    const order = await this.prisma.order.findFirst({
      where: { stripePaymentId },
    });
    if (!order) return null;

    await this.prisma.$transaction([
      this.prisma.order.update({
        where: { id: order.id },
        data: {
          status: OrderStatus.CONFIRMED,
          statusHistory: {
            create: {
              status: OrderStatus.CONFIRMED,
              note: "Payment confirmed",
            },
          },
        },
      }),
      this.prisma.payment.upsert({
        where: { orderId: order.id },
        create: {
          orderId: order.id,
          stripePaymentId,
          amount: order.total,
          status: "succeeded",
        },
        update: { status: "succeeded" },
      }),
    ]);

    if (order.userId) {
      const points = Math.floor(Number(order.total) * 10);
      await this.loyaltyService.addPoints(
        order.userId,
        points,
        "Order completed",
        order.id,
      );
    }

    return order;
  }

  findByUser(userId: string) {
    return this.prisma.order.findMany({
      where: { userId },
      include: { lineItems: { include: { menuItem: true } } },
      orderBy: { createdAt: "desc" },
    });
  }
}
