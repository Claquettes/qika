import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Category } from '../database/entities/category.entity';
import { VocabularyWord } from '../database/entities/vocabulary-word.entity';
import { UpsertCategoryDto } from './dto/category.dto';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Category)
    private readonly categoriesRepository: Repository<Category>,
    @InjectRepository(VocabularyWord)
    private readonly wordsRepository: Repository<VocabularyWord>,
  ) {}

  list(userId: string) {
    return this.categoriesRepository.find({
      where: { userId },
      select: ['id', 'name'],
      order: { name: 'ASC' },
    });
  }

  async create(userId: string, dto: UpsertCategoryDto) {
    await this.assertNameIsFree(userId, dto.name);
    const { id, name } = await this.categoriesRepository.save(
      this.categoriesRepository.create({ userId, name: dto.name }),
    );
    return { id, name };
  }

  async update(userId: string, id: string, dto: UpsertCategoryDto) {
    await this.assertOwned(userId, id);
    await this.assertNameIsFree(userId, dto.name, id);
    await this.categoriesRepository.update({ id, userId }, { name: dto.name });
    return { id, name: dto.name };
  }

  async remove(userId: string, id: string) {
    await this.assertOwned(userId, id);
    const count = await this.wordsRepository.count({ where: { categoryId: id } });
    if (count > 0) {
      throw new BadRequestException('Cannot delete category with existing words');
    }
    return this.categoriesRepository.delete({ id, userId });
  }

  private async assertOwned(userId: string, id: string) {
    if (!(await this.categoriesRepository.existsBy({ id, userId }))) {
      throw new NotFoundException('Category not found');
    }
  }

  private async assertNameIsFree(userId: string, name: string, exceptId?: string) {
    const existing = await this.categoriesRepository.findOneBy({ userId, name });
    if (existing && existing.id !== exceptId) {
      throw new ConflictException('Category already exists');
    }
  }
}
