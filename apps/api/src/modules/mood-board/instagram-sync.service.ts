import { Injectable, Logger } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { Cron, CronExpression } from "@nestjs/schedule";
import { MoodBoardService } from "./mood-board.service";

interface InstagramMedia {
  id: string;
  media_url: string;
  caption?: string;
  permalink?: string;
}

@Injectable()
export class InstagramSyncService {
  private readonly logger = new Logger(InstagramSyncService.name);

  constructor(
    private config: ConfigService,
    private moodBoardService: MoodBoardService,
  ) {}

  @Cron(CronExpression.EVERY_6_HOURS)
  async syncInstagramFeed() {
    const token = this.config.get<string>("INSTAGRAM_ACCESS_TOKEN");
    const userId = this.config.get<string>("INSTAGRAM_USER_ID");

    if (!token || !userId) {
      this.logger.debug("Instagram credentials not configured — skipping sync");
      return;
    }

    try {
      const url = `https://graph.instagram.com/${userId}/media?fields=id,caption,media_url,permalink&access_token=${token}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error(`Instagram API error: ${res.status}`);

      const data = (await res.json()) as { data: InstagramMedia[] };
      const posts = data.data.map((item) => ({
        id: item.id,
        imageUrl: item.media_url,
        caption: item.caption,
        permalink: item.permalink,
      }));

      await this.moodBoardService.upsertFromInstagram(posts);
      this.logger.log(`Synced ${posts.length} Instagram posts`);
    } catch (err) {
      this.logger.error("Instagram sync failed", err);
    }
  }
}
