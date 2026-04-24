import { Transform } from 'class-transformer';
import { IsBoolean, IsEnum, IsOptional, IsString } from 'class-validator';
import { ReviewMode, ReviewRating } from '../../database/entities/enums';

export class ReviewSessionQueryDto {
  @IsEnum(ReviewMode)
  mode!: ReviewMode;

  @IsOptional()
  @IsString()
  categoryId?: string;

  @IsOptional()
  @IsBoolean()
  @Transform(({ value }) => value === 'true' || value === true)
  training?: boolean;
}

export class SubmitReviewDto {
  @IsString()
  wordId!: string;

  @IsEnum(ReviewMode)
  mode!: ReviewMode;

  @IsEnum(ReviewRating)
  rating!: ReviewRating;
}
