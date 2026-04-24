import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './modules/auth/auth.module';
import { CasinoModule } from './modules/casino/casino.module';
import { CategoriesModule } from './modules/categories/categories.module';
import { CasinoTransaction } from './modules/database/entities/casino-transaction.entity';
import { ChineseDictionaryModule } from './modules/chinese-dictionary/chinese-dictionary.module';
import { Category } from './modules/database/entities/category.entity';
import { DailyStat } from './modules/database/entities/daily-stat.entity';
import { ReviewEvent } from './modules/database/entities/review-event.entity';
import { User } from './modules/database/entities/user.entity';
import { VocabularyWord } from './modules/database/entities/vocabulary-word.entity';
import { ReviewModule } from './modules/review/review.module';
import { StatsModule } from './modules/stats/stats.module';
import { UsersModule } from './modules/users/users.module';
import { VocabularyModule } from './modules/vocabulary/vocabulary.module';

const getTypeOrmConfig = () => {
  const databaseUrl = process.env.DATABASE_URL;
  if (databaseUrl) {
    const parsed = new URL(databaseUrl);
    return {
      type: 'postgres' as const,
      host: parsed.hostname,
      port: Number(parsed.port || 5432),
      username: decodeURIComponent(parsed.username),
      password: decodeURIComponent(parsed.password || ''),
      database: parsed.pathname.replace('/', ''),
      entities: [User, Category, VocabularyWord, ReviewEvent, DailyStat, CasinoTransaction],
      synchronize: true,
    };
  }

  return {
    type: 'postgres' as const,
    host: 'localhost',
    port: 5432,
    username: 'postgres',
    password: 'postgres',
    database: 'chinois',
    entities: [User, Category, VocabularyWord, ReviewEvent, DailyStat, CasinoTransaction],
    synchronize: true,
  };
};

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot(getTypeOrmConfig()),
    AuthModule,
    UsersModule,
    CategoriesModule,
    ChineseDictionaryModule,
    VocabularyModule,
    ReviewModule,
    StatsModule,
    CasinoModule,
  ],
})
export class AppModule {}
