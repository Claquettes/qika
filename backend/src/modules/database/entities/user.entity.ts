import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { DailyStat } from './daily-stat.entity';
import { ReviewEvent } from './review-event.entity';
import { VocabularyWord } from './vocabulary-word.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ unique: true })
  email!: string;

  @Column()
  passwordHash!: string;

  @Column({ default: 0 })
  pointsTotal!: number;

  @Column({ default: 0 })
  chipsBalance!: number;

  @Column({ type: 'float', default: 0 })
  dollarsBalance!: number;

  @Column({ default: 0 })
  streakCurrent!: number;

  @Column({ default: 0 })
  streakBest!: number;

  @Column({ type: 'timestamp', nullable: true })
  lastReviewDate!: Date | null;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;

  @OneToMany(() => VocabularyWord, (word) => word.user)
  words!: VocabularyWord[];

  @OneToMany(() => ReviewEvent, (event) => event.user)
  reviewEvents!: ReviewEvent[];

  @OneToMany(() => DailyStat, (daily) => daily.user)
  dailyStats!: DailyStat[];
}
