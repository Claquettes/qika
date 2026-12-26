import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import {
  CreateVocabularyDto,
  ImportHskDto,
  UpdateVocabularyDto,
  VocabularyQueryDto,
} from './dto/vocabulary.dto';
import { VocabularyService } from './vocabulary.service';

@ApiTags('vocabulary')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('vocabulary')
export class VocabularyController {
  constructor(private readonly vocabularyService: VocabularyService) {}

  @Get()
  list(
    @CurrentUser() user: { sub: string },
    @Query() query: VocabularyQueryDto,
  ) {
    return this.vocabularyService.list(user.sub, query);
  }

  @Get(':id')
  getById(@CurrentUser() user: { sub: string }, @Param('id', ParseUUIDPipe) id: string) {
    return this.vocabularyService.getById(user.sub, id);
  }

  @Post()
  create(@CurrentUser() user: { sub: string }, @Body() dto: CreateVocabularyDto) {
    return this.vocabularyService.create(user.sub, dto);
  }

  @Post('import-hsk')
  importHsk(@CurrentUser() user: { sub: string }, @Body() dto: ImportHskDto) {
    return this.vocabularyService.importHsk(user.sub, dto.hskLevel);
  }

  @Patch(':id')
  update(
    @CurrentUser() user: { sub: string },
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateVocabularyDto,
  ) {
    return this.vocabularyService.update(user.sub, id, dto);
  }

  @Delete(':id')
  remove(@CurrentUser() user: { sub: string }, @Param('id', ParseUUIDPipe) id: string) {
    return this.vocabularyService.remove(user.sub, id);
  }
}
