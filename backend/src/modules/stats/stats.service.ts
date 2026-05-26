import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CasinoTransaction } from '../database/entities/casino-transaction.entity';
import { DailyStat } from '../database/entities/daily-stat.entity';
import { ReviewEvent } from '../database/entities/review-event.entity';
import { User } from '../database/entities/user.entity';
import { VocabularyWord } from '../database/entities/vocabulary-word.entity';

export type StatsRange = '7d' | '30d' | '90d' | 'all';

const RANGE_DAYS: Record<Exclude<StatsRange, 'all'>, number> = {
  '7d': 7,
  '30d': 30,
  '90d': 90,
};

function parseRange(value?: string): StatsRange {
  if (value === '7d' || value === '30d' || value === '90d' || value === 'all') {
    return value;
  }
  return '7d';
}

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

  async publicStats() {
    const [totalReviews, totalUsers, totalWords] = await Promise.all([
      this.reviewEventsRepository.count(),
      this.usersRepository.count(),
      this.wordsRepository.count(),
    ]);
    return { totalReviews, totalUsers, totalWords };
  }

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

  async overview(userId: string, rangeInput?: string) {
    const range = parseRange(rangeInput);
    const rangeDays = range === 'all' ? null : RANGE_DAYS[range];

    const reviewQb = this.reviewEventsRepository
      .createQueryBuilder('event')
      .where('event.userId = :userId', { userId });
    const correctQb = this.reviewEventsRepository
      .createQueryBuilder('event')
      .where('event.userId = :userId', { userId })
      .andWhere('event."isCorrect" = true');
    const casinoQb = this.casinoTransactionsRepository
      .createQueryBuilder('tx')
      .select('COALESCE(SUM(tx."chipsAmount"), 0)', 'chipsNet')
      .addSelect('COALESCE(SUM(tx."dollarsAmount"), 0)', 'dollarsNet')
      .where('tx.userId = :userId', { userId });

    if (rangeDays !== null) {
      const interval = `${rangeDays} days`;
      reviewQb.andWhere(`event."reviewedAt" >= NOW() - INTERVAL '${interval}'`);
      correctQb.andWhere(`event."reviewedAt" >= NOW() - INTERVAL '${interval}'`);
      casinoQb.andWhere(`tx."createdAt" >= NOW() - INTERVAL '${interval}'`);
    }

    // Today's totals: read directly from events using server's CURRENT_DATE
    // to avoid Node/Postgres timezone drift on the day boundary.
    const todayQb = this.reviewEventsRepository
      .createQueryBuilder('event')
      .select('COALESCE(COUNT(*), 0)', 'reviewedToday')
      .addSelect(
        `COALESCE(SUM(CASE WHEN event."isCorrect" THEN 1 ELSE 0 END), 0)`,
        'correctToday',
      )
      .addSelect(`COALESCE(SUM(event."pointsAwarded"), 0)`, 'pointsToday')
      .where('event.userId = :userId', { userId })
      .andWhere(`event."reviewedAt"::date = CURRENT_DATE`);

    // Daily timeline: last 7 days of activity (always 7, independent of range
    // filter — used by the dashboard weekly bar chart).
    const timelineQb = this.reviewEventsRepository
      .createQueryBuilder('event')
      .select(`event."reviewedAt"::date`, 'date')
      .addSelect('COUNT(*)', 'reviewedCount')
      .addSelect(
        `SUM(CASE WHEN event."isCorrect" THEN 1 ELSE 0 END)`,
        'correctCount',
      )
      .addSelect(`SUM(event."pointsAwarded")`, 'points')
      .where('event.userId = :userId', { userId })
      .andWhere(`event."reviewedAt" >= CURRENT_DATE - INTERVAL '6 days'`)
      .groupBy(`event."reviewedAt"::date`)
      .orderBy(`event."reviewedAt"::date`, 'ASC');

    const [reviewCount, correctCount, casinoSummary, today, timelineRows] =
      await Promise.all([
        reviewQb.getCount(),
        correctQb.getCount(),
        casinoQb.getRawOne<{ chipsNet: string; dollarsNet: string }>(),
        todayQb.getRawOne<{
          reviewedToday: string;
          correctToday: string;
          pointsToday: string;
        }>(),
        timelineQb.getRawMany<{
          date: string | Date;
          reviewedCount: string;
          correctCount: string;
          points: string;
        }>(),
      ]);

    const timelineByDate = new Map<string, { reviewedCount: number; correctCount: number; points: number }>();
    for (const row of timelineRows) {
      const key = row.date instanceof Date
        ? row.date.toISOString().slice(0, 10)
        : String(row.date).slice(0, 10);
      timelineByDate.set(key, {
        reviewedCount: Number(row.reviewedCount ?? 0),
        correctCount: Number(row.correctCount ?? 0),
        points: Number(row.points ?? 0),
      });
    }
    const dailyTimeline: Array<{
      date: string;
      reviewedCount: number;
      correctCount: number;
      points: number;
    }> = [];
    const now = new Date();
    for (let i = 6; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
      const key = d.toISOString().slice(0, 10);
      const entry = timelineByDate.get(key) ?? {
        reviewedCount: 0,
        correctCount: 0,
        points: 0,
      };
      dailyTimeline.push({ date: key, ...entry });
    }

    const reviewedToday = Number(today?.reviewedToday ?? 0);
    const correctToday = Number(today?.correctToday ?? 0);
    const pointsToday = Number(today?.pointsToday ?? 0);

    return {
      range,
      rangeDays,
      dailyPoints: pointsToday,
      reviewedCardsToday: reviewedToday,
      correctAnswersToday: correctToday,
      reviewCount,
      correctCount,
      accuracy:
        reviewCount > 0 ? Math.round((correctCount / reviewCount) * 100) : 0,
      // Kept for backward compat with existing front consumers.
      weeklyReviewCount: reviewCount,
      weeklyCorrectCount: correctCount,
      weeklyAccuracy:
        reviewCount > 0 ? Math.round((correctCount / reviewCount) * 100) : 0,
      chipsNet: Number(casinoSummary?.chipsNet ?? 0),
      dollarsNet: Number(casinoSummary?.dollarsNet ?? 0),
      dailyTimeline,
    };
  }
}
