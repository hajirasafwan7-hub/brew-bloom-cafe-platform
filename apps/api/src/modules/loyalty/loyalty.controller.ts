import { Controller, Get, UseGuards } from "@nestjs/common";
import { ApiBearerAuth, ApiTags } from "@nestjs/swagger";
import { CurrentUser } from "../../common/decorators/current-user.decorator";
import { JwtAuthGuard } from "../../common/guards/jwt-auth.guard";
import { LoyaltyService } from "./loyalty.service";

@ApiTags("loyalty")
@Controller("loyalty")
export class LoyaltyController {
  constructor(private loyaltyService: LoyaltyService) {}

  @Get("tiers")
  getTiers() {
    return this.loyaltyService.getTiers();
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Get("me")
  getMe(@CurrentUser() user: { id: string }) {
    return this.loyaltyService.getAccount(user.id);
  }
}
