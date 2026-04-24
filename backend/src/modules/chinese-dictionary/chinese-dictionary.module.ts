import { Module } from '@nestjs/common';
import { ChineseDictionaryController } from './chinese-dictionary.controller';
import { ChineseDictionaryService } from './chinese-dictionary.service';

@Module({
  controllers: [ChineseDictionaryController],
  providers: [ChineseDictionaryService],
  exports: [ChineseDictionaryService],
})
export class ChineseDictionaryModule {}
