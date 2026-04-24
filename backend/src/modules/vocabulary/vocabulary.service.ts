import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { VocabularyWord } from '../database/entities/vocabulary-word.entity';
import {
  CreateVocabularyDto,
  UpdateVocabularyDto,
  VocabularyQueryDto,
} from './dto/vocabulary.dto';

@Injectable()
export class VocabularyService {
  constructor(
    @InjectRepository(VocabularyWord)
    private readonly wordsRepository: Repository<VocabularyWord>,
  ) {}

  list(userId: string, query: VocabularyQueryDto) {
    const qb = this.wordsRepository
      .createQueryBuilder('word')
      .leftJoinAndSelect('word.category', 'category')
      .where('word.userId = :userId', { userId });

    if (query.categoryId) {
      qb.andWhere('word.categoryId = :categoryId', { categoryId: query.categoryId });
    }

    if (query.search) {
      qb.andWhere(
        '(word.simplified ILIKE :search OR word.pinyinTone ILIKE :search OR word.pinyinPlain ILIKE :search OR word.meaning ILIKE :search)',
        { search: `%${query.search}%` },
      );
    }

    if (query.sort === 'oldest') qb.orderBy('word.createdAt', 'ASC');
    else if (query.sort === 'hardest') qb.orderBy('word.difficultyScore', 'DESC');
    else if (query.sort === 'mostReviewed') qb.orderBy('word.timesSeen', 'DESC');
    else qb.orderBy('word.createdAt', 'DESC');

    return qb.take(Math.min(query.limit ?? 100, 200)).getMany();
  }

  getById(userId: string, id: string) {
    return this.wordsRepository.findOneOrFail({
      where: { id, userId },
      relations: ['category'],
    });
  }

  create(userId: string, dto: CreateVocabularyDto) {
    const pinyinPlain = dto.pinyinPlain?.trim() || dto.pinyinTone?.trim() || '';
    const pinyinTone = dto.pinyinTone?.trim() || dto.pinyinPlain?.trim() || pinyinPlain;
    const now = new Date();
    return this.wordsRepository.save(
      this.wordsRepository.create({
        userId,
        categoryId: dto.categoryId,
        simplified: dto.simplified,
        traditional: dto.traditional ?? null,
        pinyinTone,
        pinyinPlain,
        meaning: dto.meaning,
        notes: dto.notes ?? null,
        unlockedAt: dto.unlockedAt ? new Date(dto.unlockedAt) : now,
        nextReviewAt: now,
      }),
    );
  }

  async update(userId: string, id: string, dto: UpdateVocabularyDto) {
    const word = await this.wordsRepository.findOneByOrFail({ id, userId });
    const pinyinPlain = dto.pinyinPlain?.trim() || dto.pinyinTone?.trim() || word.pinyinPlain;
    const pinyinTone = dto.pinyinTone?.trim() || dto.pinyinPlain?.trim() || word.pinyinTone;
    Object.assign(word, {
      categoryId: dto.categoryId,
      simplified: dto.simplified,
      traditional: dto.traditional ?? null,
      pinyinTone,
      pinyinPlain,
      meaning: dto.meaning,
      notes: dto.notes ?? null,
      unlockedAt: dto.unlockedAt ? new Date(dto.unlockedAt) : word.unlockedAt,
    });
    return this.wordsRepository.save(word);
  }

  remove(userId: string, id: string) {
    return this.wordsRepository.delete({ id, userId });
  }
}
