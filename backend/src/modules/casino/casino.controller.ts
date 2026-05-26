import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PlayGameDto } from './dto/casino.dto';
import {
  BlackjackActionDto,
  StartBlackjackDto,
} from './dto/blackjack.dto';
import { CasinoService } from './casino.service';

@ApiTags('casino')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('casino')
export class CasinoController {
  constructor(private readonly casinoService: CasinoService) {}

  @Get('wallet')
  getWallet(@CurrentUser() user: { sub: string }) {
    return this.casinoService.getWallet(user.sub);
  }

  @Get('transactions')
  getRecentTransactions(@CurrentUser() user: { sub: string }) {
    return this.casinoService.getRecentTransactions(user.sub);
  }

  @Post('play')
  play(@CurrentUser() user: { sub: string }, @Body() dto: PlayGameDto) {
    return this.casinoService.play(user.sub, dto);
  }

  @Post('blackjack/start')
  startBlackjack(
    @CurrentUser() user: { sub: string },
    @Body() dto: StartBlackjackDto,
  ) {
    return this.casinoService.startBlackjack(user.sub, dto.betChips);
  }

  @Post('blackjack/action')
  actBlackjack(
    @CurrentUser() user: { sub: string },
    @Body() dto: BlackjackActionDto,
  ) {
    return this.casinoService.actBlackjack(user.sub, dto.sessionId, dto.action);
  }
}
