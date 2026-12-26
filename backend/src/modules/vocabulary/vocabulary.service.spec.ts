import { Test } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { createRepositoryMock } from '../../test-utils/repository.mock';
import { Category } from '../database/entities/category.entity';
import { VocabularyWord } from '../database/entities/vocabulary-word.entity';
import { VocabularyService } from './vocabulary.service';

describe('VocabularyService', () => {
  const wordsRepository = createRepositoryMock();
  const categoriesRepository = createRepositoryMock();
  let service: VocabularyService;

  beforeEach(async () => {
    jest.resetAllMocks();
    categoriesRepository.existsBy.mockResolvedValue(true);
    const moduleRef = await Test.createTestingModule({
      providers: [
        VocabularyService,
        { provide: getRepositoryToken(VocabularyWord), useValue: wordsRepository },
        { provide: getRepositoryToken(Category), useValue: categoriesRepository },
      ],
    }).compile();
    service = moduleRef.get(VocabularyService);
  });

  it.each([
    [undefined, 100],
    [600, 600],
  ])('limits the list size (limit %s -> %s)', async (limit, expected) => {
    const qb = {
      leftJoinAndSelect: jest.fn().mockReturnThis(),
      where: jest.fn().mockReturnThis(),
      orderBy: jest.fn().mockReturnThis(),
      take: jest.fn().mockReturnThis(),
      getMany: jest.fn().mockResolvedValue([]),
    };
    wordsRepository.createQueryBuilder.mockReturnValue(qb);
    await service.list('u1', { limit });
    expect(qb.take).toHaveBeenCalledWith(expected);
  });

  it('creates manual vocabulary word', async () => {
    wordsRepository.save.mockResolvedValue({ id: 'w1', simplified: '老师' });
    const created = await service.create('u1', {
      simplified: '老师',
      pinyinTone: 'lǎoshī',
      pinyinPlain: 'laoshi',
      meaning: 'teacher',
      categoryId: 'c1',
    });
    expect(created.id).toBe('w1');
    expect(wordsRepository.save).toHaveBeenCalled();
  });

  it('updates and deletes word', async () => {
    wordsRepository.findOneBy.mockResolvedValue({ id: 'w1', userId: 'u1' });
    wordsRepository.save.mockResolvedValue({ id: 'w1', simplified: '学生' });
    await service.update('u1', 'w1', {
      simplified: '学生',
      pinyinTone: 'xuéshēng',
      pinyinPlain: 'xuesheng',
      meaning: 'student',
      categoryId: 'c1',
    });
    await service.remove('u1', 'w1');
    expect(wordsRepository.delete).toHaveBeenCalledWith({ id: 'w1', userId: 'u1' });
  });
});
