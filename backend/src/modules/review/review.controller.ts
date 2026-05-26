import { Body, Controller, Get, Post, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { ReviewSessionQueryDto, SubmitReviewDto } from './dto/review.dto';
import { ReviewService } from './review.service';

@ApiTags('review')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('review')
export class ReviewController {
  constructor(private readonly reviewService: ReviewService) {}

  @Get('session')
  getSession(
    @CurrentUser() user: { sub: string },
    @Query() query: ReviewSessionQueryDto,
  ) {
    return this.reviewService.getSession(
      user.sub,
      query.categoryId,
      query.training,
      undefined,
      query.hskLevel,
    );
  }

  @Post('submit')
  submit(@CurrentUser() user: { sub: string }, @Body() dto: SubmitReviewDto) {
    return this.reviewService.submit(user.sub, dto);
  }
}
