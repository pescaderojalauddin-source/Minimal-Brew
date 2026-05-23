import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { CartService } from './cart.service';
import { AddCartItemDto, UpdateCartItemDto } from './dto/add-cart-item.dto';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import type { User } from '@prisma/client';

@ApiTags('cart')
@Controller('cart')
export class CartController {
  constructor(private cart: CartService) {}

  @Get()
  get(@CurrentUser() user: User) {
    return this.cart.getOrCreate(user.id);
  }

  @Post('items')
  add(@CurrentUser() user: User, @Body() dto: AddCartItemDto) {
    return this.cart.add(user.id, dto.variantId, dto.quantity);
  }

  @Patch('items/:id')
  update(
    @CurrentUser() user: User,
    @Param('id') id: string,
    @Body() dto: UpdateCartItemDto,
  ) {
    return this.cart.update(user.id, id, dto.quantity);
  }

  @Delete('items/:id')
  remove(@CurrentUser() user: User, @Param('id') id: string) {
    return this.cart.remove(user.id, id);
  }
}
