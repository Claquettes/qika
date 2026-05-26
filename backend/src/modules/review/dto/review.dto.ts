import { Transform, Type } from 'class-transformer';
import {
  IsBoolean,
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  Max,
  Min,
} from 'class-validator';
import { HskLevel, ReviewMode, ReviewRating } from '../../database/entities/enums';

export class ReviewSessionQueryDto {
  @IsEnum(ReviewMode)
  mode!: ReviewMode;

  @IsOptional()
  @IsString()
  categoryId?: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(3)
  @Type(() => Number)
  hskLevel?: HskLevel;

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
