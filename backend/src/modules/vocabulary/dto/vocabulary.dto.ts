import { Type } from 'class-transformer';
import {
  IsDateString,
  IsEnum,
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  Max,
  Min,
  MinLength,
} from 'class-validator';
import { HskLevel, PartOfSpeech } from '../../database/entities/enums';

export class CreateVocabularyDto {
  @IsString()
  @MinLength(1)
  simplified!: string;

  @IsOptional()
  @IsString()
  traditional?: string;

  @IsOptional()
  @IsString()
  pinyinTone?: string;

  @IsOptional()
  @IsString()
  pinyinPlain?: string;

  @IsString()
  @MinLength(1)
  meaning!: string;

  @IsOptional()
  @IsString()
  notes?: string;

  @IsString()
  categoryId!: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(3)
  @Type(() => Number)
  hskLevel?: HskLevel;

  @IsOptional()
  @IsEnum(PartOfSpeech)
  partOfSpeech?: PartOfSpeech;

  @IsOptional()
  @IsDateString()
  unlockedAt?: string;
}

export class UpdateVocabularyDto extends CreateVocabularyDto {}

export class ImportHskDto {
  @IsInt()
  @Min(1)
  @Max(3)
  @Type(() => Number)
  hskLevel!: HskLevel;
}

export class VocabularyQueryDto {
  @IsOptional()
  @IsString()
  search?: string;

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
  @IsIn(['newest', 'oldest', 'hardest', 'mostReviewed'])
  sort?: 'newest' | 'oldest' | 'hardest' | 'mostReviewed';

  @IsOptional()
  @Type(() => Number)
  limit?: number = 100;
}
