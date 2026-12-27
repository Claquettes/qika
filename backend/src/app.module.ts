import { ExecutionContext, Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { APP_GUARD } from '@nestjs/core';
import { minutes, ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HealthController } from './health.controller';
import { AuthController } from './modules/auth/auth.controller';
import { AuthModule } from './modules/auth/auth.module';
import { CategoriesModule } from './modules/categories/categories.module';
import { ChineseDictionaryModule } from './modules/chinese-dictionary/chinese-dictionary.module';
import { getDataSourceOptions } from './modules/database/data-source';
import { ReviewModule } from './modules/review/review.module';
import { SpeechModule } from './modules/speech/speech.module';
import { StatsModule } from './modules/stats/stats.module';
import { UsersModule } from './modules/users/users.module';
import { VocabularyModule } from './modules/vocabulary/vocabulary.module';

const isNotSignIn = (context: ExecutionContext) =>
  context.getClass() !== AuthController;

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({ useFactory: getDataSourceOptions }),
    // Two counters: per address, and per account on the sign-in routes (see AuthController).
    ThrottlerModule.forRoot([
      { name: 'ip', ttl: minutes(1), limit: 300 },
      { name: 'account', ttl: minutes(15), limit: 10, skipIf: isNotSignIn },
    ]),
    AuthModule,
    UsersModule,
    CategoriesModule,
    ChineseDictionaryModule,
    VocabularyModule,
    ReviewModule,
    SpeechModule,
    StatsModule,
  ],
  controllers: [HealthController],
  providers: [{ provide: APP_GUARD, useClass: ThrottlerGuard }],
})
export class AppModule {}
