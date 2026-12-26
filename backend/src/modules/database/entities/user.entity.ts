import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Category } from './category.entity';
import { DailyStat } from './daily-stat.entity';
import { ReviewEvent } from './review-event.entity';
import { VocabularyWord } from './vocabulary-word.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ unique: true })
  email!: string;

  /** Only loaded when a query asks for it, so that it never reaches a response. */
  @Column({ select: false })
  passwordHash!: string;

  @Column({ type: 'varchar', length: 40, nullable: true })
  firstName!: string | null;

  @Column({ default: 0 })
  pointsTotal!: number;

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

  @OneToMany(() => Category, (category) => category.user)
  categories!: Category[];

  @OneToMany(() => VocabularyWord, (word) => word.user)
  words!: VocabularyWord[];

  @OneToMany(() => ReviewEvent, (event) => event.user)
  reviewEvents!: ReviewEvent[];

  @OneToMany(() => DailyStat, (daily) => daily.user)
  dailyStats!: DailyStat[];
}
