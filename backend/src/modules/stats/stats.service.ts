import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CasinoTransaction } from '../database/entities/casino-transaction.entity';
import { DailyStat } from '../database/entities/daily-stat.entity';
import { ReviewEvent } from '../database/entities/review-event.entity';
import { User } from '../database/entities/user.entity';
import { VocabularyWord } from '../database/entities/vocabulary-word.entity';

@Injectable()
export class StatsService {
  constructor(
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
    @InjectRepository(VocabularyWord)
    private readonly wordsRepository: Repository<VocabularyWord>,
    @InjectRepository(ReviewEvent)
    private readonly reviewEventsRepository: Repository<ReviewEvent>,
    @InjectRepository(DailyStat)
    private readonly dailyStatsRepository: Repository<DailyStat>,
    @InjectRepository(CasinoTransaction)
    private readonly casinoTransactionsRepository: Repository<CasinoTransaction>,
  ) {}

  async dashboard(userId: string) {
    const [user, totalWords, wordsDueToday, hardestWords, recentActivity, modeStats] =
      await Promise.all([
        this.usersRepository.findOneByOrFail({ id: userId }),
        this.wordsRepository.count({ where: { userId } }),
        this.wordsRepository
          .createQueryBuilder('word')
          .where('word.userId = :userId', { userId })
          .andWhere('(word.nextReviewAt IS NULL OR word.nextReviewAt <= :now)', { now: new Date() })
          .getCount(),
        this.wordsRepository.find({
          where: { userId },
          order: { difficultyScore: 'DESC' },
          take: 5,
        }),
        this.reviewEventsRepository.find({
          where: { userId },
          order: { reviewedAt: 'DESC' },
          take: 10,
          relations: ['word'],
        }),
        this.reviewEventsRepository
          .createQueryBuilder('event')
          .select('event.mode', 'mode')
          .addSelect('COUNT(*)', 'count')
          .addSelect('SUM(CASE WHEN event."isCorrect" THEN 1 ELSE 0 END)', 'correct')
          .where('event.userId = :userId', { userId })
          .groupBy('event.mode')
          .getRawMany(),
      ]);

    return {
      totalWordsUnlocked: totalWords,
      wordsDueToday,
      totalPoints: user.pointsTotal,
      chipsBalance: user.chipsBalance,
      dollarsBalance: user.dollarsBalance,
      currentStreak: user.streakCurrent,
      bestStreak: user.streakBest,
      hardestWords,
      recentReviewActivity: recentActivity,
      accuracyByMode: modeStats.map((row) => ({
        mode: row.mode,
        total: Number(row.count),
        correct: Number(row.correct),
        accuracy:
          Number(row.count) > 0
            ? Math.round((Number(row.correct) / Number(row.count)) * 100)
            : 0,
      })),
    };
  }

  async overview(userId: string) {
    const today = new Date();
    const day = new Date(today.getFullYear(), today.getMonth(), today.getDate())
      .toISOString()
      .slice(0, 10);
    const stat = await this.dailyStatsRepository.findOne({
      where: { userId, date: day },
    });
    const [casinoSummary, weeklyReviewCount, weeklyCorrectCount] = await Promise.all([
      this.casinoTransactionsRepository
        .createQueryBuilder('tx')
        .select('COALESCE(SUM(tx."chipsAmount"), 0)', 'chipsNet')
        .addSelect('COALESCE(SUM(tx."dollarsAmount"), 0)', 'dollarsNet')
        .where('tx.userId = :userId', { userId })
        .getRawOne(),
      this.reviewEventsRepository
        .createQueryBuilder('event')
        .where('event.userId = :userId', { userId })
        .andWhere(`event."reviewedAt" >= NOW() - INTERVAL '7 days'`)
        .getCount(),
      this.reviewEventsRepository
        .createQueryBuilder('event')
        .where('event.userId = :userId', { userId })
        .andWhere(`event."reviewedAt" >= NOW() - INTERVAL '7 days'`)
        .andWhere('event."isCorrect" = true')
        .getCount(),
    ]);

    return {
      dailyPoints: stat?.points ?? 0,
      reviewedCardsToday: stat?.reviewedCount ?? 0,
      correctAnswersToday: stat?.correctCount ?? 0,
      weeklyReviewCount,
      weeklyCorrectCount,
      weeklyAccuracy:
        weeklyReviewCount > 0
          ? Math.round((weeklyCorrectCount / weeklyReviewCount) * 100)
          : 0,
      chipsNet: Number(casinoSummary?.chipsNet ?? 0),
      dollarsNet: Number(casinoSummary?.dollarsNet ?? 0),
    };
  }
}
