import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { ReviewMode, ReviewRating } from './enums';
import { User } from './user.entity';
import { VocabularyWord } from './vocabulary-word.entity';

@Entity('review_events')
export class ReviewEvent {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  userId!: string;

  @Column()
  wordId!: string;

  @Column({ type: 'enum', enum: ReviewMode })
  mode!: ReviewMode;

  @Column({ type: 'enum', enum: ReviewRating })
  rating!: ReviewRating;

  @Column()
  isCorrect!: boolean;

  @Column()
  pointsAwarded!: number;

  @CreateDateColumn()
  reviewedAt!: Date;

  @ManyToOne(() => User, (user) => user.reviewEvents, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user!: User;

  @ManyToOne(() => VocabularyWord, (word) => word.reviewEvents, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'wordId' })
  word!: VocabularyWord;
}
