import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";

@Injectable()
export class MenuService {
  constructor(private prisma: PrismaService) {}

  findAll(category?: string) {
    return this.prisma.menuItem.findMany({
      where: {
        available: true,
        ...(category && category !== "All"
          ? {
              OR: [
                { category: { slug: category.toLowerCase() } },
                { tags: { has: category } },
              ],
            }
          : {}),
      },
      include: { category: true },
      orderBy: { name: "asc" },
    });
  }

  findCategories() {
    return this.prisma.menuCategory.findMany({
      orderBy: { sortOrder: "asc" },
    });
  }

  findById(id: string) {
    return this.prisma.menuItem.findUnique({
      where: { id },
      include: { category: true },
    });
  }
}
