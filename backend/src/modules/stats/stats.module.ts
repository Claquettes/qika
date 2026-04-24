import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CasinoTransaction } from '../database/entities/casino-transaction.entity';
import { DailyStat } from '../database/entities/daily-stat.entity';
import { ReviewEvent } from '../database/entities/review-event.entity';
import { User } from '../database/entities/user.entity';
import { VocabularyWord } from '../database/entities/vocabulary-word.entity';
import { StatsController } from './stats.controller';
import { StatsService } from './stats.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      User,
      VocabularyWord,
      ReviewEvent,
      DailyStat,
      CasinoTransaction,
    ]),
  ],
  controllers: [StatsController],
  providers: [StatsService],
})
export class StatsModule {}
