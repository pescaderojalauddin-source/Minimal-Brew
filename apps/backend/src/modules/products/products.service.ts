import { Injectable, NotFoundException } from '@nestjs/common';
import type { Prisma } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import { FilterProductsDto } from './dto/filter-products.dto';
import { CreateProductDto } from './dto/create-product.dto';

@Injectable()
export class ProductsService {
  constructor(private prisma: PrismaService) {}

  async list(filters: FilterProductsDto) {
    const where: Prisma.ProductWhereInput = { isActive: true };

    if (filters.type) where.type = filters.type;
    if (filters.category) where.category = { slug: filters.category };
    if (filters.flavor?.length) where.flavorNotes = { hasSome: filters.flavor };
    if (filters.brewMethod) where.brewMethods = { has: filters.brewMethod };
    if (filters.search) {
      where.OR = [
        { name: { contains: filters.search, mode: 'insensitive' } },
        { description: { contains: filters.search, mode: 'insensitive' } },
        { origin: { contains: filters.search, mode: 'insensitive' } },
      ];
    }

    const orderBy: Prisma.ProductOrderByWithRelationInput = (() => {
      switch (filters.sort) {
        case 'price-asc':
          return { basePrice: 'asc' };
        case 'price-desc':
          return { basePrice: 'desc' };
        case 'new':
          return { createdAt: 'desc' };
        case 'popular':
        default:
          return { isFeatured: 'desc' };
      }
    })();

    const page = filters.page ?? 1;
    const limit = filters.limit ?? 12;

    const [items, total] = await Promise.all([
      this.prisma.product.findMany({
        where,
        orderBy,
        skip: (page - 1) * limit,
        take: limit,
        include: {
          category: true,
          options: true,
          variants: true,
        },
      }),
      this.prisma.product.count({ where }),
    ]);

    return { data: items, total, page, limit };
  }

  async featured() {
    return this.prisma.product.findMany({
      where: { isFeatured: true, isActive: true },
      take: 4,
      include: { category: true, variants: true, options: true },
    });
  }

  async bySlug(slug: string) {
    const product = await this.prisma.product.findUnique({
      where: { slug },
      include: {
        category: true,
        options: true,
        variants: true,
        reviews: { include: { user: { select: { id: true, name: true } } } },
      },
    });
    if (!product) throw new NotFoundException('Product not found');
    return product;
  }

  async create(dto: CreateProductDto) {
    return this.prisma.product.create({
      data: {
        name: dto.name,
        slug: dto.slug,
        description: dto.description,
        longDescription: dto.longDescription,
        type: dto.type,
        basePrice: dto.basePrice,
        categoryId: dto.categoryId,
        images: dto.images,
        flavorNotes: dto.flavorNotes,
        origin: dto.origin,
        roastLevel: dto.roastLevel,
        process: dto.process,
        altitude: dto.altitude,
        isFeatured: dto.isFeatured ?? false,
      },
    });
  }
}
