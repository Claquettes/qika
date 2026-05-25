import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CasinoController } from './casino.controller';
import { CasinoService } from './casino.service';
import { BlackjackSessionStore } from './blackjack/blackjack-session.store';
import { CasinoTransaction } from '../database/entities/casino-transaction.entity';
import { User } from '../database/entities/user.entity';

@Module({
  imports: [TypeOrmModule.forFeature([User, CasinoTransaction])],
  controllers: [CasinoController],
  providers: [CasinoService, BlackjackSessionStore],
})
export class CasinoModule {}
