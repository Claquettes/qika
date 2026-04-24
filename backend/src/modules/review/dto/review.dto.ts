import { IsEnum, IsString } from 'class-validator';
import {
  ReviewMode,
  ReviewRating,
} from '../../database/entities/enums';

export class ReviewSessionQueryDto {
  @IsEnum(ReviewMode)
  mode!: ReviewMode;
}

export class SubmitReviewDto {
  @IsString()
  wordId!: string;

  @IsEnum(ReviewMode)
  mode!: ReviewMode;

  @IsEnum(ReviewRating)
  rating!: ReviewRating;
}
