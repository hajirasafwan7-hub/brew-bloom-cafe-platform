import { Controller, Get, Post, Query } from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";
import { MoodBoardService } from "./mood-board.service";
import { InstagramSyncService } from "./instagram-sync.service";

@ApiTags("mood-board")
@Controller("mood-board")
export class MoodBoardController {
  constructor(
    private moodBoardService: MoodBoardService,
    private instagramSync: InstagramSyncService,
  ) {}

  @Get()
  findAll(
    @Query("page") page?: string,
    @Query("limit") limit?: string,
  ) {
    return this.moodBoardService.findAll(
      parseInt(page ?? "1", 10),
      parseInt(limit ?? "20", 10),
    );
  }

  @Post("sync")
  async triggerSync() {
    await this.instagramSync.syncInstagramFeed();
    return { synced: true };
  }
}
