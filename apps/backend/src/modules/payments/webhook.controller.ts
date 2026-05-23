import { Controller, Headers, HttpCode, Logger, Post, RawBodyRequest, Req } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import type { Request } from 'express';
import { Public } from '../../common/decorators/public.decorator';

/**
 * Stripe webhook stub.
 *
 * In production:
 *   const event = stripe.webhooks.constructEvent(req.rawBody, sig, secret);
 *   switch (event.type) { ... }
 */
@ApiTags('payments')
@Controller('payments/webhook')
export class WebhookController {
  private readonly logger = new Logger('WebhookController');

  @Public()
  @HttpCode(200)
  @Post()
  handle(
    @Headers('stripe-signature') signature: string | undefined,
    @Req() req: RawBodyRequest<Request>,
  ) {
    this.logger.log(
      `Stripe webhook received (sig: ${signature ? 'present' : 'missing'}, ` +
        `body bytes: ${req.rawBody?.length ?? 0})`,
    );
    return { received: true };
  }
}
