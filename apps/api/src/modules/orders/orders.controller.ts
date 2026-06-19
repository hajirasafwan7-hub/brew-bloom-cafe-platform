import { Body, Controller, Get, Post, UseGuards } from "@nestjs/common";
import { ApiBearerAuth, ApiTags } from "@nestjs/swagger";
import { CurrentUser } from "../../common/decorators/current-user.decorator";
import { JwtAuthGuard } from "../../common/guards/jwt-auth.guard";
import { CheckoutOrderDto, CreateDraftOrderDto } from "./dto/orders.dto";
import { OrdersService } from "./orders.service";

@ApiTags("orders")
@Controller("orders")
export class OrdersController {
  constructor(private ordersService: OrdersService) {}

  @Post("draft")
  createDraft(@Body() dto: CreateDraftOrderDto) {
    return this.ordersService.createDraft(null, dto);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Post("draft/authenticated")
  createDraftAuth(
    @CurrentUser() user: { id: string },
    @Body() dto: CreateDraftOrderDto,
  ) {
    return this.ordersService.createDraft(user.id, dto);
  }

  @Post("checkout")
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  checkout(@CurrentUser() user: { id: string }, @Body() dto: CheckoutOrderDto) {
    return this.ordersService.checkout(dto.orderId, user.id);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Get("me")
  myOrders(@CurrentUser() user: { id: string }) {
    return this.ordersService.findByUser(user.id);
  }
}
