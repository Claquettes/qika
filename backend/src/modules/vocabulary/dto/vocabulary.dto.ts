import { Type } from 'class-transformer';
import {
  IsDateString,
  IsIn,
  IsOptional,
  IsString,
  MinLength,
} from 'class-validator';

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
  @IsDateString()
  unlockedAt?: string;
}

export class UpdateVocabularyDto extends CreateVocabularyDto {}

export class VocabularyQueryDto {
  @IsOptional()
  @IsString()
  search?: string;

  @IsOptional()
  @IsString()
  categoryId?: string;

  @IsOptional()
  @IsIn(['newest', 'oldest', 'hardest', 'mostReviewed'])
  sort?: 'newest' | 'oldest' | 'hardest' | 'mostReviewed';

  @IsOptional()
  @Type(() => Number)
  limit?: number = 100;
}
