import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CategoriesService } from './categories.service';
import { UpsertCategoryDto } from './dto/category.dto';

type Me = { sub: string };

@ApiTags('categories')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('categories')
export class CategoriesController {
  constructor(private readonly categoriesService: CategoriesService) {}

  @Get()
  list(@CurrentUser() user: Me) {
    return this.categoriesService.list(user.sub);
  }

  @Post()
  create(@CurrentUser() user: Me, @Body() dto: UpsertCategoryDto) {
    return this.categoriesService.create(user.sub, dto);
  }

  @Patch(':id')
  update(
    @CurrentUser() user: Me,
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpsertCategoryDto,
  ) {
    return this.categoriesService.update(user.sub, id, dto);
  }

  @Delete(':id')
  remove(@CurrentUser() user: Me, @Param('id', ParseUUIDPipe) id: string) {
    return this.categoriesService.remove(user.sub, id);
  }
}
