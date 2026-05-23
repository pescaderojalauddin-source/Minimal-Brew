import { Body, Controller, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { IsString } from 'class-validator';
import { PaymentsService } from './payments.service';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import type { User } from '@prisma/client';

class CreateIntentDto {
  @IsString()
  orderId!: string;
}

@ApiTags('payments')
@Controller('payments')
export class PaymentsController {
  constructor(private payments: PaymentsService) {}

  @Post('intent')
  createIntent(@CurrentUser() user: User, @Body() dto: CreateIntentDto) {
    return this.payments.createIntent(user.id, dto.orderId);
  }
}
