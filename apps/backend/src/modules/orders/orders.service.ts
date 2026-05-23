import { BadRequestException, Injectable } from '@nestjs/common';
import { OrderStatus, Prisma } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import { CartService } from '../cart/cart.service';
import { CreateOrderDto, DeliveryMethod } from './dto/create-order.dto';

@Injectable()
export class OrdersService {
  constructor(
    private prisma: PrismaService,
    private cart: CartService,
  ) {}

  async listMine(userId: string) {
    return this.prisma.order.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      include: this.include,
    });
  }

  async findOne(userId: string, id: string) {
    return this.prisma.order.findFirst({
      where: { id, userId },
      include: this.include,
    });
  }

  async create(userId: string, dto: CreateOrderDto) {
    const cart = await this.cart.getOrCreate(userId);
    if (cart.items.length === 0) throw new BadRequestException('Cart is empty');

    const subtotal = cart.items.reduce(
      (sum, item) => sum + Number(item.variant.price) * item.quantity,
      0,
    );
    const shippingCost = dto.deliveryMethod === DeliveryMethod.COURIER ? 5 : 0;
    const total = subtotal + shippingCost;

    const number = `MB-${new Date().getFullYear()}-${Math.floor(Math.random() * 1_000_000)
      .toString()
      .padStart(6, '0')}`;

    return this.prisma.$transaction(async (tx) => {
      const order = await tx.order.create({
        data: {
          number,
          userId,
          status: OrderStatus.PENDING,
          subtotal: new Prisma.Decimal(subtotal),
          shippingCost: new Prisma.Decimal(shippingCost),
          total: new Prisma.Decimal(total),
          addressId: dto.addressId,
          pickupPointId: dto.pickupPointId,
          promoCode: dto.promoCode,
          deliveryMethod: dto.deliveryMethod,
          items: {
            create: cart.items.map((item) => ({
              variantId: item.variantId,
              quantity: item.quantity,
              priceAtPurchase: item.variant.price,
            })),
          },
        },
        include: this.include,
      });
      await tx.cartItem.deleteMany({ where: { cartId: cart.id } });
      return order;
    });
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
    address: true,
  } as const;
}
