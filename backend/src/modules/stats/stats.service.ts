import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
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
  ) {}

  async dashboard(userId: string) {
    const [user, totalWords, wordsDueToday, hardestWords, recentActivity] =
      await Promise.all([
        this.usersRepository.findOneByOrFail({ id: userId }),
        this.wordsRepository.count({ where: { userId } }),
        this.wordsRepository
          .createQueryBuilder('word')
          .where('word.userId = :userId', { userId })
          .andWhere('word.nextReviewAt <= :now', { now: new Date() })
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
      ]);

    return {
      totalWordsUnlocked: totalWords,
      wordsDueToday,
      totalPoints: user.pointsTotal,
      currentStreak: user.streakCurrent,
      bestStreak: user.streakBest,
      hardestWords,
      recentReviewActivity: recentActivity,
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
    return {
      dailyPoints: stat?.points ?? 0,
      reviewedCardsToday: stat?.reviewedCount ?? 0,
      correctAnswersToday: stat?.correctCount ?? 0,
    };
  }
}
