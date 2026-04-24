import { Test } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { createRepositoryMock } from '../../test-utils/repository.mock';
import { VocabularyWord } from '../database/entities/vocabulary-word.entity';
import { VocabularyService } from './vocabulary.service';

describe('VocabularyService', () => {
  const wordsRepository = createRepositoryMock();
  let service: VocabularyService;

  beforeEach(async () => {
    jest.resetAllMocks();
    const moduleRef = await Test.createTestingModule({
      providers: [
        VocabularyService,
        { provide: getRepositoryToken(VocabularyWord), useValue: wordsRepository },
      ],
    }).compile();
    service = moduleRef.get(VocabularyService);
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
    wordsRepository.findOneByOrFail.mockResolvedValue({ id: 'w1', userId: 'u1' });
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
