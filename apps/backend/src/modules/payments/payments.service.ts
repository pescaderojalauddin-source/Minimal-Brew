import { BadRequestException, Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../../prisma/prisma.service';

/**
 * Stripe stub.
 *
 * Real implementation: install `stripe` package and instantiate it with the
 * secret key. For now we return a fake clientSecret so the frontend can wire up
 * the UI without a real Stripe account.
 */
@Injectable()
export class PaymentsService {
  private readonly logger = new Logger('PaymentsService');

  constructor(
    private config: ConfigService,
    private prisma: PrismaService,
  ) {}

  async createIntent(userId: string, orderId: string) {
    const order = await this.prisma.order.findFirst({ where: { id: orderId, userId } });
    if (!order) throw new BadRequestException('Order not found');

    const secret = this.config.get<string>('STRIPE_SECRET_KEY');
    if (!secret) {
      this.logger.warn('STRIPE_SECRET_KEY not configured — returning stub clientSecret');
      return {
        clientSecret: `stub_pi_${order.id}_secret_xxx`,
        paymentIntentId: `stub_pi_${order.id}`,
      };
    }

    // TODO: real Stripe integration
    //   import Stripe from 'stripe';
    //   const stripe = new Stripe(secret);
    //   const intent = await stripe.paymentIntents.create({
    //     amount: Math.round(Number(order.total) * 100),
    //     currency: 'usd',
    //     metadata: { orderId: order.id },
    //   });
    //   return { clientSecret: intent.client_secret!, paymentIntentId: intent.id };
    throw new Error('Stripe SDK not yet integrated');
  }
}
