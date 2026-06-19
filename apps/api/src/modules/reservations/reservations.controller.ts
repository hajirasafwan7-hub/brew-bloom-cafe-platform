import { Body, Controller, Get, Post, Query, UseGuards } from "@nestjs/common";
import { ApiBearerAuth, ApiTags } from "@nestjs/swagger";
import { CurrentUser } from "../../common/decorators/current-user.decorator";
import { JwtAuthGuard } from "../../common/guards/jwt-auth.guard";
import { CreateReservationDto } from "./dto/reservations.dto";
import { ReservationsService } from "./reservations.service";

@ApiTags("reservations")
@Controller("reservations")
export class ReservationsController {
  constructor(private reservationsService: ReservationsService) {}

  @Get("slots")
  getSlots(
    @Query("date") date: string,
    @Query("partySize") partySize: string,
  ) {
    return this.reservationsService.getAvailableSlots(
      date,
      parseInt(partySize, 10) || 2,
    );
  }

  @Post()
  create(@Body() dto: CreateReservationDto) {
    return this.reservationsService.create(dto);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Post("authenticated")
  createAuth(
    @CurrentUser() user: { id: string },
    @Body() dto: CreateReservationDto,
  ) {
    return this.reservationsService.create(dto, user.id);
  }
}
