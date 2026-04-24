import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  Unique,
} from 'typeorm';
import { User } from './user.entity';

@Entity('daily_stats')
@Unique(['userId', 'date'])
export class DailyStat {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  userId!: string;

  @Column({ type: 'date' })
  date!: string;

  @Column({ default: 0 })
  points!: number;

  @Column({ default: 0 })
  reviewedCount!: number;

  @Column({ default: 0 })
  correctCount!: number;

  @ManyToOne(() => User, (user) => user.dailyStats, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user!: User;
}
