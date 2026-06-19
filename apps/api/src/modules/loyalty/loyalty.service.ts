import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";

const TIERS = [
  { name: "Seed", minPoints: 0 },
  { name: "Sprout", minPoints: 200 },
  { name: "Petal", minPoints: 500 },
  { name: "Bloom", minPoints: 1000 },
];

@Injectable()
export class LoyaltyService {
  constructor(private prisma: PrismaService) {}

  createAccount(userId: string) {
    return this.prisma.loyaltyAccount.create({
      data: { userId, points: 0, tier: "Seed" },
    });
  }

  async getAccount(userId: string) {
    const account = await this.prisma.loyaltyAccount.findUnique({
      where: { userId },
      include: {
        transactions: { orderBy: { createdAt: "desc" }, take: 10 },
      },
    });
    if (!account) return null;

    const currentTierIndex = TIERS.findIndex((t) => t.name === account.tier);
    const nextTier = TIERS[currentTierIndex + 1] ?? null;

    return {
      ...account,
      nextTier: nextTier?.name ?? null,
      nextRewardAt: nextTier?.minPoints ?? account.points,
      progress: nextTier
        ? Math.min(
            100,
            Math.round(
              ((account.points - TIERS[currentTierIndex].minPoints) /
                (nextTier.minPoints - TIERS[currentTierIndex].minPoints)) *
                100,
            ),
          )
        : 100,
    };
  }

  async addPoints(
    userId: string,
    points: number,
    reason: string,
    orderId?: string,
  ) {
    const account = await this.prisma.loyaltyAccount.findUnique({
      where: { userId },
    });
    if (!account) return null;

    const newPoints = account.points + points;
    const tier =
      [...TIERS].reverse().find((t) => newPoints >= t.minPoints)?.name ??
      "Seed";

    return this.prisma.$transaction([
      this.prisma.loyaltyAccount.update({
        where: { userId },
        data: { points: newPoints, tier },
      }),
      this.prisma.loyaltyTransaction.create({
        data: { accountId: account.id, points, reason, orderId },
      }),
    ]);
  }

  getTiers() {
    return this.prisma.rewardTier.findMany({ orderBy: { minPoints: "asc" } });
  }
}
