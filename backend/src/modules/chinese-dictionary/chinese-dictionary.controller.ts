import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsInt,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
  MinLength,
} from 'class-validator';
import { HskLevel } from '../database/entities/enums';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { ChineseDictionaryService } from './chinese-dictionary.service';

class SuggestQueryDto {
  @IsString()
  @MinLength(1)
  @MaxLength(100)
  query!: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(6)
  @Type(() => Number)
  hskLevel?: HskLevel;
}

@ApiTags('chinese-dictionary')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('chinese-dictionary')
export class ChineseDictionaryController {
  constructor(private readonly dictionaryService: ChineseDictionaryService) {}

  @Get('suggest')
  suggest(@Query() query: SuggestQueryDto) {
    return this.dictionaryService.suggest(query.query, query.hskLevel);
  }
}
