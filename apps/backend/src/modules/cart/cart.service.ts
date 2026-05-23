import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class CartService {
  constructor(private prisma: PrismaService) {}

  async getOrCreate(userId: string) {
    const existing = await this.prisma.cart.findUnique({
      where: { userId },
      include: this.include,
    });
    if (existing) return existing;
    return this.prisma.cart.create({
      data: { userId },
      include: this.include,
    });
  }

  async add(userId: string, variantId: string, quantity: number) {
    const cart = await this.getOrCreate(userId);
    await this.prisma.cartItem.upsert({
      where: { cartId_variantId: { cartId: cart.id, variantId } },
      create: { cartId: cart.id, variantId, quantity },
      update: { quantity: { increment: quantity } },
    });
    return this.getOrCreate(userId);
  }

  async update(userId: string, itemId: string, quantity: number) {
    const cart = await this.getOrCreate(userId);
    const item = await this.prisma.cartItem.findFirst({
      where: { id: itemId, cartId: cart.id },
    });
    if (!item) throw new NotFoundException('Cart item not found');
    await this.prisma.cartItem.update({ where: { id: itemId }, data: { quantity } });
    return this.getOrCreate(userId);
  }

  async remove(userId: string, itemId: string) {
    const cart = await this.getOrCreate(userId);
    await this.prisma.cartItem.deleteMany({ where: { id: itemId, cartId: cart.id } });
    return this.getOrCreate(userId);
  }

  private readonly include = {
    items: {
      include: {
        variant: {
          include: {
            product: { select: { id: true, name: true, slug: true, images: true } },
          },
        },
      },
    },
  } as const;
}
