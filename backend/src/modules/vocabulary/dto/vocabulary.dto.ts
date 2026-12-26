import { Type } from 'class-transformer';
import {
  IsDateString,
  IsEnum,
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  IsUUID,
  Max,
  MaxLength,
  Min,
  MinLength,
} from 'class-validator';
import { HskLevel, PartOfSpeech } from '../../database/entities/enums';

export class CreateVocabularyDto {
  @IsString()
  @MinLength(1)
  @MaxLength(50)
  simplified!: string;

  @IsOptional()
  @IsString()
  @MaxLength(50)
  traditional?: string;

  @IsOptional()
  @IsString()
  @MaxLength(200)
  pinyinTone?: string;

  @IsOptional()
  @IsString()
  @MaxLength(200)
  pinyinPlain?: string;

  @IsString()
  @MinLength(1)
  @MaxLength(500)
  meaning!: string;

  @IsOptional()
  @IsString()
  @MaxLength(2000)
  notes?: string;

  @IsUUID()
  categoryId!: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(6)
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
  @Max(6)
  @Type(() => Number)
  hskLevel!: HskLevel;
}

export class VocabularyQueryDto {
  @IsOptional()
  @IsString()
  @MaxLength(100)
  search?: string;

  @IsOptional()
  @IsUUID()
  categoryId?: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(6)
  @Type(() => Number)
  hskLevel?: HskLevel;

  @IsOptional()
  @IsIn(['newest', 'oldest', 'hardest', 'mostReviewed'])
  sort?: 'newest' | 'oldest' | 'hardest' | 'mostReviewed';

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(6000)
  @Type(() => Number)
  limit?: number = 100;
}
