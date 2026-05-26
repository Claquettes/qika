import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { StatsService } from './stats.service';

@ApiTags('stats')
@Controller('stats')
export class StatsController {
  constructor(private readonly statsService: StatsService) {}

  @Get('public')
  publicStats() {
    return this.statsService.publicStats();
  }

  @Get('dashboard')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  dashboard(@CurrentUser() user: { sub: string }) {
    return this.statsService.dashboard(user.sub);
  }

  @Get('overview')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  overview(
    @CurrentUser() user: { sub: string },
    @Query('range') range?: string,
  ) {
    return this.statsService.overview(user.sub, range);
  }
}
