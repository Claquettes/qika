import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CasinoTransaction } from '../database/entities/casino-transaction.entity';
import { DailyStat } from '../database/entities/daily-stat.entity';
import { ReviewEvent } from '../database/entities/review-event.entity';
import {
  CasinoTransactionType,
  HskLevel,
  ReviewRating,
} from '../database/entities/enums';
import { User } from '../database/entities/user.entity';
import { VocabularyWord } from '../database/entities/vocabulary-word.entity';
import { SubmitReviewDto } from './dto/review.dto';

const POINTS_MAP: Record<ReviewRating, number> = {
  AGAIN: 0,
  HARD: 2,
  GOOD: 5,
  EASY: 10,
};

const CHIPS_MAP: Record<ReviewRating, number> = {
  AGAIN: 0,
  HARD: 1,
  GOOD: 3,
  EASY: 5,
};

@Injectable()
export class ReviewService {
  constructor(
    @InjectRepository(VocabularyWord)
    private readonly wordsRepository: Repository<VocabularyWord>,
    @InjectRepository(ReviewEvent)
    private readonly reviewEventsRepository: Repository<ReviewEvent>,
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
    @InjectRepository(DailyStat)
    private readonly dailyStatsRepository: Repository<DailyStat>,
    @InjectRepository(CasinoTransaction)
    private readonly casinoTransactionsRepository: Repository<CasinoTransaction>,
  ) {}

  getSession(
    userId: string,
    categoryId?: string,
    training = false,
    limit = 30,
    hskLevel?: HskLevel,
  ) {
    const now = new Date();
    const qb = this.wordsRepository
      .createQueryBuilder('word')
      .leftJoinAndSelect('word.category', 'category')
      .where('word.userId = :userId', { userId });
    if (!training) {
      qb.andWhere('(word.nextReviewAt IS NULL OR word.nextReviewAt <= :now)', {
        now,
      });
    }
    if (categoryId) {
      qb.andWhere('word.categoryId = :categoryId', { categoryId });
    }
    if (hskLevel) {
      qb.andWhere('word.hskLevel = :hskLevel', { hskLevel });
    }
    return qb
      .orderBy('word.nextReviewAt', 'ASC')
      .addOrderBy('word.difficultyScore', 'DESC')
      .limit(limit)
      .getMany();
  }

  async submit(userId: string, dto: SubmitReviewDto) {
    const word = await this.wordsRepository.findOneByOrFail({
      id: dto.wordId,
      userId,
    });

    const now = new Date();
    const seen = word.timesSeen + 1;
    const isCorrect = dto.rating !== ReviewRating.AGAIN;
    const timesCorrect = word.timesCorrect + (isCorrect ? 1 : 0);
    const timesWrong = word.timesWrong + (isCorrect ? 0 : 1);

    const intervalHours =
      dto.rating === ReviewRating.AGAIN
        ? 0.25
        : dto.rating === ReviewRating.HARD
          ? 6
          : dto.rating === ReviewRating.GOOD
            ? Math.max(12, word.difficultyScore * 18)
            : Math.max(24, word.difficultyScore * 48);

    const difficultyDelta =
      dto.rating === ReviewRating.AGAIN
        ? 0.35
        : dto.rating === ReviewRating.HARD
          ? 0.15
          : dto.rating === ReviewRating.GOOD
            ? -0.05
            : -0.12;

    const nextReviewAt = new Date(
      now.getTime() + intervalHours * 60 * 60 * 1000,
    );
    const difficultyScore = Math.max(
      0.5,
      word.difficultyScore + difficultyDelta,
    );
    const pointsAwarded = POINTS_MAP[dto.rating];
    const chipsAwarded = CHIPS_MAP[dto.rating];
    const day = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    const updatedWord = await this.wordsRepository.save({
      ...word,
      timesSeen: seen,
      timesCorrect,
      timesWrong,
      difficultyScore,
      lastReviewedAt: now,
      nextReviewAt,
    });

    await this.reviewEventsRepository.save({
      userId,
      wordId: word.id,
      mode: dto.mode,
      rating: dto.rating,
      isCorrect,
      pointsAwarded,
    });

    const user = await this.usersRepository.findOneByOrFail({ id: userId });
    const lastDate = user.lastReviewDate
      ? new Date(
          user.lastReviewDate.getFullYear(),
          user.lastReviewDate.getMonth(),
          user.lastReviewDate.getDate(),
        )
      : null;
    const dayDiff = lastDate
      ? Math.floor((day.getTime() - lastDate.getTime()) / (24 * 60 * 60 * 1000))
      : 0;
    const streakCurrent =
      dayDiff === 1
        ? user.streakCurrent + 1
        : dayDiff === 0
          ? user.streakCurrent
          : 1;
    const streakBest = Math.max(user.streakBest, streakCurrent);

    await this.usersRepository.save({
      ...user,
      pointsTotal: user.pointsTotal + pointsAwarded,
      chipsBalance: user.chipsBalance + chipsAwarded,
      streakCurrent,
      streakBest,
      lastReviewDate: now,
    });

    if (chipsAwarded > 0) {
      await this.casinoTransactionsRepository.save(
        this.casinoTransactionsRepository.create({
          userId,
          type: CasinoTransactionType.CHIPS_EARNED,
          game: null,
          chipsAmount: chipsAwarded,
          dollarsAmount: 0,
          metadata: { reason: 'review', rating: dto.rating },
        }),
      );
    }

    const dayDate = day.toISOString().slice(0, 10);
    const daily = await this.dailyStatsRepository.findOne({
      where: { userId, date: dayDate },
    });
    if (daily) {
      await this.dailyStatsRepository.save({
        ...daily,
        points: daily.points + pointsAwarded,
        reviewedCount: daily.reviewedCount + 1,
        correctCount: daily.correctCount + (isCorrect ? 1 : 0),
      });
    } else {
      await this.dailyStatsRepository.save({
        userId,
        date: dayDate,
        points: pointsAwarded,
        reviewedCount: 1,
        correctCount: isCorrect ? 1 : 0,
      });
    }

    return { word: updatedWord, pointsAwarded, chipsAwarded, nextReviewAt };
  }
}
