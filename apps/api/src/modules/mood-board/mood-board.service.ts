import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";

@Injectable()
export class MoodBoardService {
  constructor(private prisma: PrismaService) {}

  findAll(page = 1, limit = 20) {
    const skip = (page - 1) * limit;
    return this.prisma.moodBoardPost.findMany({
      orderBy: { syncedAt: "desc" },
      skip,
      take: limit,
    });
  }

  upsertFromInstagram(posts: {
    id: string;
    imageUrl: string;
    caption?: string;
    permalink?: string;
  }[]) {
    return Promise.all(
      posts.map((post) =>
        this.prisma.moodBoardPost.upsert({
          where: { instagramId: post.id },
          create: {
            instagramId: post.id,
            imageUrl: post.imageUrl,
            caption: post.caption,
            permalink: post.permalink,
          },
          update: {
            imageUrl: post.imageUrl,
            caption: post.caption,
            permalink: post.permalink,
            syncedAt: new Date(),
          },
        }),
      ),
    );
  }
}
