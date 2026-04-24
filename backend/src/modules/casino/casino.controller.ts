import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PlayGameDto } from './dto/casino.dto';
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
}
