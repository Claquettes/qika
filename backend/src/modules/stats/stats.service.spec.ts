import { Test } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { createRepositoryMock } from '../../test-utils/repository.mock';
import { CasinoTransaction } from '../database/entities/casino-transaction.entity';
import { DailyStat } from '../database/entities/daily-stat.entity';
import { ReviewEvent } from '../database/entities/review-event.entity';
import { User } from '../database/entities/user.entity';
import { VocabularyWord } from '../database/entities/vocabulary-word.entity';
import { StatsService } from './stats.service';

describe('StatsService', () => {
  const usersRepository = createRepositoryMock();
  const wordsRepository = createRepositoryMock();
  const reviewEventsRepository = createRepositoryMock();
  const dailyStatsRepository = createRepositoryMock();
  const casinoTransactionsRepository = createRepositoryMock();
  let service: StatsService;

  beforeEach(async () => {
    jest.resetAllMocks();
    wordsRepository.createQueryBuilder.mockReturnValue({
      where: jest.fn().mockReturnThis(),
      andWhere: jest.fn().mockReturnThis(),
      select: jest.fn().mockReturnThis(),
      addSelect: jest.fn().mockReturnThis(),
      groupBy: jest.fn().mockReturnThis(),
      getRawMany: jest.fn().mockResolvedValue([]),
      getCount: jest.fn().mockResolvedValue(3),
    });
    reviewEventsRepository.createQueryBuilder.mockReturnValue({
      where: jest.fn().mockReturnThis(),
      andWhere: jest.fn().mockReturnThis(),
      getCount: jest.fn().mockResolvedValue(0),
      select: jest.fn().mockReturnThis(),
      addSelect: jest.fn().mockReturnThis(),
      groupBy: jest.fn().mockReturnThis(),
      orderBy: jest.fn().mockReturnThis(),
      getRawMany: jest.fn().mockResolvedValue([]),
      getRawOne: jest.fn().mockResolvedValue({
        reviewedToday: 0,
        correctToday: 0,
        pointsToday: 0,
      }),
    });
    casinoTransactionsRepository.createQueryBuilder.mockReturnValue({
      select: jest.fn().mockReturnThis(),
      addSelect: jest.fn().mockReturnThis(),
      where: jest.fn().mockReturnThis(),
      andWhere: jest.fn().mockReturnThis(),
      getRawOne: jest.fn().mockResolvedValue({ chipsNet: 0, dollarsNet: 0 }),
    });
    const moduleRef = await Test.createTestingModule({
      providers: [
        StatsService,
        { provide: getRepositoryToken(User), useValue: usersRepository },
        { provide: getRepositoryToken(VocabularyWord), useValue: wordsRepository },
        { provide: getRepositoryToken(ReviewEvent), useValue: reviewEventsRepository },
        { provide: getRepositoryToken(DailyStat), useValue: dailyStatsRepository },
        {
          provide: getRepositoryToken(CasinoTransaction),
          useValue: casinoTransactionsRepository,
        },
      ],
    }).compile();
    service = moduleRef.get(StatsService);
  });

  it('returns overview filtered by range with daily timeline', async () => {
    const result = await service.overview('u1', '7d');
    expect(result.range).toBe('7d');
    expect(result.rangeDays).toBe(7);
    expect(result.reviewCount).toBe(0);
    expect(result.accuracy).toBe(0);
    expect(result.dailyTimeline).toHaveLength(7);
    expect(result.dailyTimeline[0]).toMatchObject({
      reviewedCount: 0,
      correctCount: 0,
      points: 0,
    });
  });

  it('falls back to 7d when range is invalid', async () => {
    const result = await service.overview('u1', 'bogus');
    expect(result.range).toBe('7d');
    expect(result.rangeDays).toBe(7);
  });

  it('supports the all range with no period filter', async () => {
    const result = await service.overview('u1', 'all');
    expect(result.range).toBe('all');
    expect(result.rangeDays).toBeNull();
  });

  it('returns dashboard totals', async () => {
    usersRepository.findOneByOrFail.mockResolvedValue({
      pointsTotal: 25,
      chipsBalance: 12,
      dollarsBalance: 7.5,
      streakCurrent: 2,
      streakBest: 4,
    });
    wordsRepository.count.mockResolvedValue(10);
    wordsRepository.find.mockResolvedValue([{ id: 'w1' }]);
    reviewEventsRepository.find.mockResolvedValue([{ id: 'e1' }]);
    const result = await service.dashboard('u1');
    expect(result.totalWordsUnlocked).toBe(10);
    expect(result.totalPoints).toBe(25);
  });
});
