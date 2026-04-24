import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { IsString, MinLength } from 'class-validator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { ChineseDictionaryService } from './chinese-dictionary.service';

class SuggestQueryDto {
  @IsString()
  @MinLength(1)
  query!: string;
}

@ApiTags('chinese-dictionary')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('chinese-dictionary')
export class ChineseDictionaryController {
  constructor(private readonly dictionaryService: ChineseDictionaryService) {}

  @Get('suggest')
  suggest(@Query() query: SuggestQueryDto) {
    return this.dictionaryService.suggest(query.query);
  }
}
