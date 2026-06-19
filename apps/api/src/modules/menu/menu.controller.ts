import { Controller, Get, Param, Query } from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";
import { MenuService } from "./menu.service";

@ApiTags("menu")
@Controller("menu")
export class MenuController {
  constructor(private menuService: MenuService) {}

  @Get()
  findAll(@Query("category") category?: string) {
    return this.menuService.findAll(category);
  }

  @Get("categories")
  findCategories() {
    return this.menuService.findCategories();
  }

  @Get(":id")
  findOne(@Param("id") id: string) {
    return this.menuService.findById(id);
  }
}
