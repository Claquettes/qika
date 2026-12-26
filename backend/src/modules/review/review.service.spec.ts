import { Test } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { createRepositoryMock } from '../../test-utils/repository.mock';
import { DailyStat } from '../database/entities/daily-stat.entity';
import { ReviewEvent } from '../database/entities/review-event.entity';
import { ReviewMode, ReviewRating } from '../database/entities/enums';
import { User } from '../database/entities/user.entity';
import { VocabularyWord } from '../database/entities/vocabulary-word.entity';
import { ReviewService } from './review.service';

describe('ReviewService', () => {
  const wordsRepository = createRepositoryMock();
  const reviewEventsRepository = createRepositoryMock();
  const usersRepository = createRepositoryMock();
  const dailyStatsRepository = createRepositoryMock();
  let service: ReviewService;

  beforeEach(async () => {
    jest.resetAllMocks();
    const moduleRef = await Test.createTestingModule({
      providers: [
        ReviewService,
        { provide: getRepositoryToken(VocabularyWord), useValue: wordsRepository },
        { provide: getRepositoryToken(ReviewEvent), useValue: reviewEventsRepository },
        { provide: getRepositoryToken(User), useValue: usersRepository },
        { provide: getRepositoryToken(DailyStat), useValue: dailyStatsRepository },
      ],
    }).compile();
    service = moduleRef.get(ReviewService);
  });

  it('updates stats after wrong', async () => {
    wordsRepository.findOneByOrFail.mockResolvedValue({
      id: 'w1',
      userId: 'u1',
      timesSeen: 1,
      timesCorrect: 1,
      timesWrong: 0,
      difficultyScore: 1,
    });
    wordsRepository.save.mockImplementation(async (v: any) => v);
    usersRepository.findOneByOrFail.mockResolvedValue({
      id: 'u1',
      pointsTotal: 0,
      streakCurrent: 0,
      streakBest: 0,
      lastReviewDate: null,
    });
    usersRepository.save.mockResolvedValue({});
    dailyStatsRepository.findOne.mockResolvedValue(null);
    dailyStatsRepository.save.mockResolvedValue({});
    reviewEventsRepository.save.mockResolvedValue({});

    const result = await service.submit('u1', {
      wordId: 'w1',
      mode: ReviewMode.CHINESE_TO_ENGLISH,
      rating: ReviewRating.AGAIN,
    });

    expect(result.pointsAwarded).toBe(0);
    expect(result.word.timesWrong).toBe(1);
    expect(result.word.difficultyScore).toBeGreaterThan(1);
  });

  const daysAgo = (days: number) => {
    const date = new Date();
    date.setDate(date.getDate() - days);
    return date;
  };

  it.each([
    ['first review ever', null, 0, 1],
    ['same day, streak never started', daysAgo(0), 0, 1],
    ['same day', daysAgo(0), 3, 3],
    ['next day', daysAgo(1), 3, 4],
    ['after a gap', daysAgo(4), 3, 1],
  ])('computes the streak: %s', async (_case, lastReviewDate, before, after) => {
    wordsRepository.findOneByOrFail.mockResolvedValue({ id: 'w1', difficultyScore: 1 });
    usersRepository.findOneByOrFail.mockResolvedValue({
      pointsTotal: 0,
      streakCurrent: before,
      streakBest: before,
      lastReviewDate,
    });
    await service.submit('u1', {
      wordId: 'w1',
      mode: ReviewMode.CHINESE_TO_FRENCH,
      rating: ReviewRating.GOOD,
    });
    expect(usersRepository.save).toHaveBeenCalledWith(
      expect.objectContaining({ streakCurrent: after }),
    );
  });
});
