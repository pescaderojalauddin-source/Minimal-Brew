import { PrismaClient, ProductType, Role } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

const CATEGORIES = [
  { name: 'Beans', slug: 'beans' },
  { name: 'Drinks', slug: 'drinks' },
  { name: 'Equipment', slug: 'equipment' },
];

interface SeedProduct {
  name: string;
  slug: string;
  description: string;
  longDescription?: string;
  type: ProductType;
  categorySlug: string;
  basePrice: number;
  images: string[];
  flavorNotes: string[];
  origin?: string;
  roastLevel?: string;
  process?: string;
  altitude?: string;
  brewMethods?: string[];
  isFeatured?: boolean;
  variants?: { attributes: Record<string, string>; sku: string; price: number; stock: number }[];
}

const PRODUCTS: SeedProduct[] = [
  // ── BEANS ─────────────────────────────────────────────────────
  {
    name: 'Yirgacheffe Konga',
    slug: 'yirgacheffe-konga',
    description: 'Floral, citrus, honey. A delicate Ethiopian classic.',
    longDescription: 'Sourced from the Konga cooperative in Yirgacheffe, Ethiopia. Washed processing brings out tea-like clarity and jasmine aromatics.',
    type: ProductType.BEANS,
    categorySlug: 'beans',
    basePrice: 18,
    images: ['https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=900&q=80'],
    flavorNotes: ['Floral', 'Citrus', 'Honey'],
    origin: 'Ethiopia, Yirgacheffe',
    roastLevel: 'Light',
    process: 'Washed',
    altitude: '1900–2200m',
    brewMethods: ['V60', 'Aeropress', 'Chemex'],
    isFeatured: true,
    variants: [
      { attributes: { size: '250g', grind: 'Whole bean' }, sku: 'YK-250-WB', price: 18, stock: 50 },
      { attributes: { size: '500g', grind: 'Whole bean' }, sku: 'YK-500-WB', price: 34, stock: 25 },
      { attributes: { size: '250g', grind: 'Filter' }, sku: 'YK-250-FI', price: 18, stock: 30 },
    ],
  },
  {
    name: 'Colombia La Esperanza',
    slug: 'colombia-la-esperanza',
    description: 'Chocolate, caramel, plum. A balanced everyday espresso.',
    type: ProductType.BEANS,
    categorySlug: 'beans',
    basePrice: 16,
    images: ['https://images.unsplash.com/photo-1559525839-d9acfd3fd02f?w=900&q=80'],
    flavorNotes: ['Chocolate', 'Caramel', 'Plum'],
    origin: 'Colombia, Huila',
    roastLevel: 'Medium',
    process: 'Washed',
    altitude: '1700m',
    brewMethods: ['Espresso', 'V60'],
    isFeatured: true,
    variants: [
      { attributes: { size: '250g', grind: 'Whole bean' }, sku: 'COL-250-WB', price: 16, stock: 60 },
      { attributes: { size: '250g', grind: 'Espresso' }, sku: 'COL-250-ES', price: 16, stock: 40 },
    ],
  },
  {
    name: 'Kenya Nyeri AA',
    slug: 'kenya-nyeri-aa',
    description: 'Blackcurrant, tomato, brown sugar. Loud and juicy.',
    type: ProductType.BEANS,
    categorySlug: 'beans',
    basePrice: 20,
    images: ['https://images.unsplash.com/photo-1587049352851-8d4e89133924?w=900&q=80'],
    flavorNotes: ['Blackcurrant', 'Tomato', 'Brown sugar'],
    origin: 'Kenya, Nyeri',
    roastLevel: 'Light',
    process: 'Washed',
    altitude: '1800m',
    brewMethods: ['V60', 'Chemex'],
    isFeatured: true,
  },
  {
    name: 'Guatemala Huehuetenango',
    slug: 'guatemala-huehuetenango',
    description: 'Cocoa, almond, orange peel. A volcanic classic.',
    type: ProductType.BEANS,
    categorySlug: 'beans',
    basePrice: 17,
    images: ['https://images.unsplash.com/photo-1599639957043-f3aa5c986398?w=900&q=80'],
    flavorNotes: ['Cocoa', 'Almond', 'Orange'],
    origin: 'Guatemala, Huehuetenango',
    roastLevel: 'Medium',
    process: 'Washed',
    altitude: '1600m',
    brewMethods: ['V60', 'Espresso'],
  },
  {
    name: 'Costa Rica Tarrazú',
    slug: 'costa-rica-tarrazu',
    description: 'Honey, apple, walnut. Bright body, clean finish.',
    type: ProductType.BEANS,
    categorySlug: 'beans',
    basePrice: 19,
    images: ['https://images.unsplash.com/photo-1610632380989-680fe40816c6?w=900&q=80'],
    flavorNotes: ['Honey', 'Apple', 'Walnut'],
    origin: 'Costa Rica, Tarrazú',
    roastLevel: 'Light',
    process: 'Honey',
    altitude: '1900m',
    brewMethods: ['V60', 'Aeropress'],
  },
  {
    name: 'Brazil Cerrado',
    slug: 'brazil-cerrado',
    description: 'Chocolate, nuts, caramel. Smooth and crowd-pleasing.',
    type: ProductType.BEANS,
    categorySlug: 'beans',
    basePrice: 14,
    images: ['https://images.unsplash.com/photo-1611854779393-1b2da9d400fe?w=900&q=80'],
    flavorNotes: ['Chocolate', 'Nuts', 'Caramel'],
    origin: 'Brazil, Cerrado',
    roastLevel: 'Medium-dark',
    process: 'Natural',
    altitude: '1200m',
    brewMethods: ['Espresso', 'French Press'],
  },
  {
    name: 'Ethiopia Sidamo Natural',
    slug: 'ethiopia-sidamo-natural',
    description: 'Strawberry, blueberry, dark chocolate. Wild and fruit-forward.',
    type: ProductType.BEANS,
    categorySlug: 'beans',
    basePrice: 21,
    images: ['https://images.unsplash.com/photo-1610889556528-9a770e32642f?w=900&q=80'],
    flavorNotes: ['Strawberry', 'Blueberry', 'Dark chocolate'],
    origin: 'Ethiopia, Sidamo',
    roastLevel: 'Light',
    process: 'Natural',
    altitude: '2000m',
    brewMethods: ['V60', 'Chemex'],
  },
  {
    name: 'House Blend',
    slug: 'house-blend',
    description: 'Cocoa, hazelnut, brown sugar. Our daily companion.',
    type: ProductType.BEANS,
    categorySlug: 'beans',
    basePrice: 13,
    images: ['https://images.unsplash.com/photo-1494314671902-399b18174975?w=900&q=80'],
    flavorNotes: ['Cocoa', 'Hazelnut', 'Brown sugar'],
    roastLevel: 'Medium',
    process: 'Blend',
    brewMethods: ['Espresso', 'V60', 'French Press'],
  },

  // ── DRINKS ────────────────────────────────────────────────────
  {
    name: 'Espresso',
    slug: 'espresso',
    description: 'A double shot. Bold and direct.',
    type: ProductType.DRINK,
    categorySlug: 'drinks',
    basePrice: 3.5,
    images: ['https://images.unsplash.com/photo-1610889556528-9a770e32642f?w=900&q=80'],
    flavorNotes: ['Bold', 'Bittersweet'],
    isFeatured: true,
  },
  {
    name: 'Flat White',
    slug: 'flat-white',
    description: 'Espresso with silky steamed milk.',
    type: ProductType.DRINK,
    categorySlug: 'drinks',
    basePrice: 4.5,
    images: ['https://images.unsplash.com/photo-1577968897966-3d4325b36b61?w=900&q=80'],
    flavorNotes: ['Creamy', 'Balanced'],
  },
  {
    name: 'Cappuccino',
    slug: 'cappuccino',
    description: 'Espresso, steamed milk, soft foam.',
    type: ProductType.DRINK,
    categorySlug: 'drinks',
    basePrice: 4.5,
    images: ['https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=900&q=80'],
    flavorNotes: ['Velvety', 'Sweet'],
  },
  {
    name: 'V60 Pour-over',
    slug: 'v60-pour-over',
    description: 'Single-origin filter, brewed to order.',
    type: ProductType.DRINK,
    categorySlug: 'drinks',
    basePrice: 5.5,
    images: ['https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=900&q=80'],
    flavorNotes: ['Clean', 'Layered'],
  },
  {
    name: 'Cold Brew',
    slug: 'cold-brew',
    description: '14-hour brew. Smooth, low acidity.',
    type: ProductType.DRINK,
    categorySlug: 'drinks',
    basePrice: 5,
    images: ['https://images.unsplash.com/photo-1517959105821-eaf2591984ca?w=900&q=80'],
    flavorNotes: ['Smooth', 'Chocolate'],
  },

  // ── EQUIPMENT ─────────────────────────────────────────────────
  {
    name: 'V60 Dripper',
    slug: 'v60-dripper',
    description: 'Ceramic, slow, beautiful. The classic pour-over.',
    type: ProductType.EQUIPMENT,
    categorySlug: 'equipment',
    basePrice: 28,
    images: ['https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=900&q=80'],
    flavorNotes: [],
    isFeatured: true,
  },
  {
    name: 'Aeropress',
    slug: 'aeropress',
    description: 'Portable, forgiving, fast. The traveler favorite.',
    type: ProductType.EQUIPMENT,
    categorySlug: 'equipment',
    basePrice: 35,
    images: ['https://images.unsplash.com/photo-1606040149717-e64a64e4ebe7?w=900&q=80'],
    flavorNotes: [],
  },
  {
    name: 'Burr Grinder',
    slug: 'burr-grinder',
    description: 'Conical burrs. Precise grind for every method.',
    type: ProductType.EQUIPMENT,
    categorySlug: 'equipment',
    basePrice: 140,
    images: ['https://images.unsplash.com/photo-1611080626919-7cf5a9dbab12?w=900&q=80'],
    flavorNotes: [],
  },
  {
    name: 'Pour-over Kettle',
    slug: 'pour-over-kettle',
    description: 'Gooseneck spout. Precision is everything.',
    type: ProductType.EQUIPMENT,
    categorySlug: 'equipment',
    basePrice: 75,
    images: ['https://images.unsplash.com/photo-1561873747-7e89eb91d28b?w=900&q=80'],
    flavorNotes: [],
  },
];

async function main() {
  console.log('🌱 Seeding database…');

  // Categories
  const categoryMap = new Map<string, string>();
  for (const cat of CATEGORIES) {
    const row = await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {},
      create: { name: cat.name, slug: cat.slug },
    });
    categoryMap.set(cat.slug, row.id);
  }
  console.log(`  ✔ ${CATEGORIES.length} categories`);

  // Products
  for (const p of PRODUCTS) {
    const categoryId = categoryMap.get(p.categorySlug);
    if (!categoryId) throw new Error(`Unknown category ${p.categorySlug}`);

    await prisma.product.upsert({
      where: { slug: p.slug },
      update: {},
      create: {
        name: p.name,
        slug: p.slug,
        description: p.description,
        longDescription: p.longDescription,
        type: p.type,
        basePrice: p.basePrice,
        categoryId,
        images: p.images,
        flavorNotes: p.flavorNotes,
        origin: p.origin,
        roastLevel: p.roastLevel,
        process: p.process,
        altitude: p.altitude,
        brewMethods: p.brewMethods ?? [],
        isFeatured: p.isFeatured ?? false,
        variants: p.variants
          ? {
              create: p.variants.map((v) => ({
                attributes: v.attributes,
                sku: v.sku,
                price: v.price,
                stock: v.stock,
              })),
            }
          : undefined,
      },
    });
  }
  console.log(`  ✔ ${PRODUCTS.length} products`);

  // Admin user
  const adminEmail = 'admin@minimal-brew.test';
  const passwordHash = await bcrypt.hash('admin-12345', 12);
  await prisma.user.upsert({
    where: { email: adminEmail },
    update: {},
    create: {
      email: adminEmail,
      password: passwordHash,
      name: 'Admin',
      role: Role.ADMIN,
    },
  });
  console.log(`  ✔ admin user (${adminEmail} / admin-12345)`);

  console.log('🌱 Done.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
