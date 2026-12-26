import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

export const DEFAULT_PACKAGES = [
  {
    name: 'Essential Elegance',
    slug: 'essential-elegance',
    tag: 'Intimate Celebrations',
    priceAed: 49000,
    savingsText: 'Save AED 12,000',
    coverImage: '/reference_assets/hero_grecian_haldi.jpg',
    blurb: 'A graceful single-function celebration, thoughtfully styled with bespoke florals and architectural uplighting.',
    isPopular: false,
    isActive: true,
    includedItems: [
      'Pastel Blossom Ceremonial Mandap / Arch',
      'Grecian Roman Column Backdrop or Flower Wall',
      'Pastel Aisle Floral Runners (20m continuous)',
      'Full Room Wireless Astera AX5 Uplighting',
      'Gold Chiavari Dining Chairs (up to 150)',
      'Brushed Brass Minimalist Welcome Board',
    ],
    addOnServices: [
      { id: 'addon-dj', name: 'Live DJ & Pro Sound System', priceAed: 8500 },
      { id: 'addon-sfx', name: 'Special Effects (Cold Sparks x4 & Low Fog)', priceAed: 4500 },
      { id: 'addon-photo', name: 'Luxury Photography & Drone Coverage', priceAed: 12000 },
      { id: 'addon-floral', name: 'Signature Fresh Rose Aisle Upgrade', priceAed: 6000 },
    ],
  },
  {
    name: 'Signature Grand Atelier',
    slug: 'signature-grand-atelier',
    tag: 'Most Popular Choice',
    priceAed: 99000,
    savingsText: 'Save AED 24,000',
    coverImage: '/reference_assets/hero_mandap_red.jpg',
    blurb: 'Our signature multi-day wedding experience, fully produced with monumental florals, mirror stages, and cold pyrotechnics.',
    isPopular: true,
    isActive: true,
    includedItems: [
      'Royal Red Dutch Rose Mandap (6m x 4.5m)',
      'Bling Gold Mirror Reflection Stage (12m x 6m)',
      'Red Rose Spherical Table Centrepieces (x25)',
      'Mediterranean Blue Azulejo Bar Counter (4.2m)',
      'Arabic Heritage Persian Carpet Photobooth',
      'Grand Welcome Ornate Baroque Mirror Sign',
      'Astera Intelligent Hall Lighting & Pin-Spotting',
    ],
    addOnServices: [
      { id: 'addon-dj', name: 'Live DJ, Truss & L-Acoustics Sound', priceAed: 11500 },
      { id: 'addon-sfx', name: 'Special Effects (Sparkulars x6, CO2 & Confetti)', priceAed: 6500 },
      { id: 'addon-photo', name: 'Editorial Cinema & Drone Team (2 Days)', priceAed: 18000 },
      { id: 'addon-bar', name: 'Bespoke Mixology & Barista Service', priceAed: 7500 },
    ],
  },
  {
    name: 'The Royal Four Seasons Luxe',
    slug: 'royal-four-seasons-luxe',
    tag: 'Ultra-Luxury Multi-Day Grandeur',
    priceAed: 185000,
    savingsText: 'Save AED 38,000',
    coverImage: '/catalog/fs_catalog_08_stage_curve_wave_screen_triple_arch.jpg',
    blurb: 'Turnkey palatial celebrations designed for Atlantis The Royal, Bulgari, or Emirates Palace with 4K LED kinetic staging.',
    isPopular: false,
    isActive: true,
    includedItems: [
      'Royal Red Naomi Rose Grand Mandap (6m x 4.5m)',
      'Stepped Organic Curved Wave Screen Stage (7.3m)',
      'Art Deco Gold Geometric Bar Counter (6m)',
      'Royal Floral Mehendi Swing (Jhoola) in Silk',
      'Triple Arched French Window Floral Backdrop (7.0m)',
      'Concert L-Acoustics Sound System & DJ Truss',
      'Dedicated On-Site Production Director',
    ],
    addOnServices: [
      { id: 'addon-dj', name: 'Celebrity DJ & Concert Lighting Rig', priceAed: 18000 },
      { id: 'addon-sfx', name: 'Special Effects (Pyro x8, Low-Fog & Laser Show)', priceAed: 9500 },
      { id: 'addon-photo', name: 'Royal Documentary Photo + Film Crew', priceAed: 26000 },
      { id: 'addon-invite', name: 'Custom Gold-Foil Boxed & Digital Invites', priceAed: 8000 },
    ],
  },
];

@Injectable()
export class PackagesService {
  constructor(private prisma: PrismaService) {}

  private async ensureSeeded() {
    const count = await this.prisma.package.count();
    if (count === 0) {
      for (const pkg of DEFAULT_PACKAGES) {
        await this.prisma.package.create({ data: pkg }).catch(() => {});
      }
    }
  }

  async findAllPublic() {
    await this.ensureSeeded();
    return this.prisma.package.findMany({
      where: { isActive: true },
      orderBy: { priceAed: 'asc' },
    });
  }

  async findAllAdmin() {
    await this.ensureSeeded();
    return this.prisma.package.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }

  async create(dto: {
    name: string;
    tag?: string;
    blurb?: string;
    priceAed: number;
    savingsText?: string;
    coverImage?: string;
    includedItems?: string[];
    addOnServices?: Array<{ id: string; name: string; priceAed: number }>;
    isPopular?: boolean;
    isActive?: boolean;
  }) {
    const baseSlug = (dto.name || 'package')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    const slug = `${baseSlug}-${Date.now().toString().slice(-4)}`;

    return this.prisma.package.create({
      data: {
        name: dto.name,
        slug,
        tag: dto.tag || 'Curated Collection',
        blurb: dto.blurb || '',
        priceAed: Number(dto.priceAed) || 0,
        savingsText: dto.savingsText || '',
        coverImage: dto.coverImage || '/reference_assets/hero_mandap_red.jpg',
        includedItems: Array.isArray(dto.includedItems) ? dto.includedItems : [],
        addOnServices: Array.isArray(dto.addOnServices) ? dto.addOnServices : [],
        isPopular: Boolean(dto.isPopular),
        isActive: dto.isActive !== undefined ? Boolean(dto.isActive) : true,
      },
    });
  }

  async update(id: string, dto: any) {
    const existing = await this.prisma.package.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException('Package not found');
    return this.prisma.package.update({
      where: { id },
      data: {
        name: dto.name ?? existing.name,
        tag: dto.tag ?? existing.tag,
        blurb: dto.blurb ?? existing.blurb,
        priceAed: dto.priceAed !== undefined ? Number(dto.priceAed) : existing.priceAed,
        savingsText: dto.savingsText ?? existing.savingsText,
        coverImage: dto.coverImage ?? existing.coverImage,
        includedItems: dto.includedItems ?? existing.includedItems,
        addOnServices: dto.addOnServices ?? existing.addOnServices,
        isPopular: dto.isPopular !== undefined ? Boolean(dto.isPopular) : existing.isPopular,
        isActive: dto.isActive !== undefined ? Boolean(dto.isActive) : existing.isActive,
      },
    });
  }

  async remove(id: string) {
    const existing = await this.prisma.package.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException('Package not found');
    await this.prisma.package.delete({ where: { id } });
    return { success: true };
  }

  // Cart operations (DB persistence for logged-in users or sessionId)
  async getCart(userId?: string, sessionId?: string) {
    if (!userId && !sessionId) return [];
    const where = userId ? { userId } : { sessionId };
    return this.prisma.cartItem.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });
  }

  async addToCart(dto: {
    userId?: string;
    sessionId?: string;
    packageId: string;
    packageName: string;
    packageImage?: string;
    basePriceAed: number;
    selectedAddOns?: Array<{ id: string; name: string; priceAed: number }>;
    totalPriceAed: number;
    quantity?: number;
  }) {
    return this.prisma.cartItem.create({
      data: {
        userId: dto.userId || null,
        sessionId: dto.sessionId || null,
        packageId: dto.packageId,
        packageName: dto.packageName,
        packageImage: dto.packageImage || null,
        basePriceAed: Number(dto.basePriceAed) || 0,
        selectedAddOns: Array.isArray(dto.selectedAddOns) ? dto.selectedAddOns : [],
        totalPriceAed: Number(dto.totalPriceAed) || 0,
        quantity: Number(dto.quantity) || 1,
      },
    });
  }

  async removeCartItem(id: string) {
    await this.prisma.cartItem.delete({ where: { id } }).catch(() => {});
    return { success: true };
  }

  async clearCart(userId?: string, sessionId?: string) {
    if (!userId && !sessionId) return { success: true };
    const where = userId ? { userId } : { sessionId };
    await this.prisma.cartItem.deleteMany({ where });
    return { success: true };
  }

  // Promo Code Management & Validation
  private async ensureDefaultPromos() {
    const count = await this.prisma.promoCode.count();
    if (count === 0) {
      await this.prisma.promoCode
        .createMany({
          data: [
            {
              code: 'ROYAL10',
              discountType: 'PERCENT',
              discountValue: 10,
              expiresAt: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000),
              isActive: true,
            },
            {
              code: 'WEDIT5000',
              discountType: 'FLAT',
              discountValue: 5000,
              expiresAt: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000),
              isActive: true,
            },
          ],
        })
        .catch(() => {});
    }
  }

  async getAllPromos() {
    await this.ensureDefaultPromos();
    return this.prisma.promoCode.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }

  async createPromo(dto: {
    code: string;
    discountType?: string;
    discountValue: number;
    expiresAt?: string;
  }) {
    const normalized = String(dto.code || '')
      .trim()
      .toUpperCase()
      .replace(/\s+/g, '');
    if (!normalized) throw new NotFoundException('Promo code is required');

    return this.prisma.promoCode.create({
      data: {
        code: normalized,
        discountType: dto.discountType === 'FLAT' ? 'FLAT' : 'PERCENT',
        discountValue: Number(dto.discountValue) || 0,
        expiresAt: dto.expiresAt ? new Date(dto.expiresAt) : null,
        isActive: true,
      },
    });
  }

  async deletePromo(id: string) {
    await this.prisma.promoCode.delete({ where: { id } }).catch(() => {});
    return { success: true };
  }

  async validatePromo(code: string, amount: number) {
    await this.ensureDefaultPromos();
    const normalized = String(code || '')
      .trim()
      .toUpperCase();
    const promo = await this.prisma.promoCode.findUnique({ where: { code: normalized } });
    if (!promo || !promo.isActive) {
      return { valid: false, message: 'Invalid or inactive promo code' };
    }
    if (promo.expiresAt && new Date(promo.expiresAt).getTime() < Date.now()) {
      return { valid: false, message: 'This promo code has expired' };
    }
    const base = Number(amount) || 0;
    const rawDiscount =
      promo.discountType === 'FLAT'
        ? Number(promo.discountValue)
        : Math.round((base * Number(promo.discountValue)) / 100);
    const discountAmount = Math.min(base, Math.max(0, rawDiscount));
    const finalTotal = Math.max(0, base - discountAmount);

    return {
      valid: true,
      code: promo.code,
      discountType: promo.discountType,
      discountValue: promo.discountValue,
      discountAmount,
      finalTotal,
      expiresAt: promo.expiresAt,
    };
  }
}
