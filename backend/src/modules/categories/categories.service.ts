import { BadRequestException, Injectable } from '@nestjs/common';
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

  list() {
    return this.categoriesRepository.find({ order: { name: 'ASC' } });
  }

  create(dto: UpsertCategoryDto) {
    return this.categoriesRepository.save(this.categoriesRepository.create({ name: dto.name }));
  }

  async update(id: string, dto: UpsertCategoryDto) {
    const existing = await this.categoriesRepository.findOneByOrFail({ id });
    existing.name = dto.name;
    return this.categoriesRepository.save(existing);
  }

  async remove(id: string) {
    const count = await this.wordsRepository.count({ where: { categoryId: id } });
    if (count > 0) {
      throw new BadRequestException('Cannot delete category with existing words');
    }
    return this.categoriesRepository.delete({ id });
  }
}
