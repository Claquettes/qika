import { BadRequestException } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { createRepositoryMock } from '../../test-utils/repository.mock';
import { Category } from '../database/entities/category.entity';
import { VocabularyWord } from '../database/entities/vocabulary-word.entity';
import { CategoriesService } from './categories.service';

describe('CategoriesService', () => {
  const categoriesRepository = createRepositoryMock();
  const wordsRepository = createRepositoryMock();
  let service: CategoriesService;

  beforeEach(async () => {
    jest.resetAllMocks();
    categoriesRepository.existsBy.mockResolvedValue(true);
    const moduleRef = await Test.createTestingModule({
      providers: [
        CategoriesService,
        { provide: getRepositoryToken(Category), useValue: categoriesRepository },
        { provide: getRepositoryToken(VocabularyWord), useValue: wordsRepository },
      ],
    }).compile();
    service = moduleRef.get(CategoriesService);
  });

  it('creates category', async () => {
    categoriesRepository.save.mockResolvedValue({ id: 'c1', name: 'People' });
    await expect(service.create('u1', { name: 'People' })).resolves.toEqual({
      id: 'c1',
      name: 'People',
    });
  });

  it('prevents deletion when words depend on it', async () => {
    wordsRepository.count.mockResolvedValue(1);
    await expect(service.remove('u1', 'c1')).rejects.toBeInstanceOf(BadRequestException);
  });
});
