import { Module } from "@nestjs/common";
import { MoodBoardController } from "./mood-board.controller";
import { MoodBoardService } from "./mood-board.service";
import { InstagramSyncService } from "./instagram-sync.service";

@Module({
  controllers: [MoodBoardController],
  providers: [MoodBoardService, InstagramSyncService],
})
export class MoodBoardModule {}
