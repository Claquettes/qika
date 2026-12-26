import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { HSK_CORPUS } from '../chinese-dictionary/hsk';
import { Category } from '../database/entities/category.entity';
import { HskLevel } from '../database/entities/enums';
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
    @InjectRepository(Category)
    private readonly categoriesRepository: Repository<Category>,
  ) {}

  list(userId: string, query: VocabularyQueryDto) {
    const qb = this.wordsRepository
      .createQueryBuilder('word')
      .leftJoinAndSelect('word.category', 'category')
      .where('word.userId = :userId', { userId });

    if (query.categoryId) {
      qb.andWhere('word.categoryId = :categoryId', { categoryId: query.categoryId });
    }

    if (query.hskLevel) {
      qb.andWhere('word.hskLevel = :hskLevel', { hskLevel: query.hskLevel });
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

    return qb.take(Math.min(query.limit ?? 100, 2000)).getMany();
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
        hskLevel: dto.hskLevel ?? null,
        partOfSpeech: dto.partOfSpeech ?? null,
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
      hskLevel: dto.hskLevel ?? word.hskLevel,
      partOfSpeech: dto.partOfSpeech ?? word.partOfSpeech,
      unlockedAt: dto.unlockedAt ? new Date(dto.unlockedAt) : word.unlockedAt,
    });
    return this.wordsRepository.save(word);
  }

  remove(userId: string, id: string) {
    return this.wordsRepository.delete({ id, userId });
  }

  async importHsk(userId: string, hskLevel: HskLevel) {
    const entries = HSK_CORPUS.filter((e) => e.hskLevel === hskLevel);
    if (entries.length === 0) {
      throw new BadRequestException('No entries for this HSK level');
    }

    const categories = await this.categoriesRepository.find();
    const categoryByName = new Map(categories.map((c) => [c.name, c]));
    const fallbackCategory = categories[0];
    if (!fallbackCategory) {
      throw new BadRequestException('No category available — please seed categories first');
    }

    const existing = await this.wordsRepository.find({
      where: { userId },
      select: ['simplified', 'pinyinPlain'],
    });
    const existingKeys = new Set(
      existing.map((w) => `${w.simplified}|${w.pinyinPlain}`),
    );

    const now = new Date();
    const toInsert: VocabularyWord[] = [];
    let skipped = 0;
    for (const entry of entries) {
      const key = `${entry.simplified}|${entry.pinyinPlain}`;
      if (existingKeys.has(key)) {
        skipped += 1;
        continue;
      }
      existingKeys.add(key);
      const category = categoryByName.get(entry.theme) ?? fallbackCategory;
      toInsert.push(
        this.wordsRepository.create({
          userId,
          categoryId: category.id,
          simplified: entry.simplified,
          traditional: entry.traditional ?? null,
          pinyinTone: entry.pinyinTone,
          pinyinPlain: entry.pinyinPlain,
          meaning: entry.meaningFr,
          notes: null,
          hskLevel: entry.hskLevel,
          partOfSpeech: entry.partOfSpeech,
          unlockedAt: now,
          nextReviewAt: now,
        }),
      );
    }

    if (toInsert.length > 0) {
      await this.wordsRepository.save(toInsert, { chunk: 100 });
    }

    return {
      hskLevel,
      imported: toInsert.length,
      skipped,
      total: entries.length,
    };
  }
}
