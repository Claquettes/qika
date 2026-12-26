import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Category } from './category.entity';
import { HskLevel, PartOfSpeech } from './enums';
import { ReviewEvent } from './review-event.entity';
import { User } from './user.entity';

@Entity('vocabulary_words')
export class VocabularyWord {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  userId!: string;

  @Column()
  categoryId!: string;

  @Column()
  simplified!: string;

  @Column({ type: 'varchar', nullable: true })
  traditional!: string | null;

  @Column()
  pinyinTone!: string;

  @Column()
  pinyinPlain!: string;

  @Column()
  meaning!: string;

  @Column({ type: 'text', nullable: true })
  notes!: string | null;

  @Column({ type: 'varchar', nullable: true })
  audioUrl!: string | null;

  @Column({ type: 'int', nullable: true })
  hskLevel!: HskLevel | null;

  @Column({ type: 'varchar', nullable: true })
  partOfSpeech!: PartOfSpeech | null;

  @Column({ type: 'timestamp' })
  unlockedAt!: Date;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;

  @Column({ default: 0 })
  timesSeen!: number;

  @Column({ default: 0 })
  timesCorrect!: number;

  @Column({ default: 0 })
  timesWrong!: number;

  @Column({ type: 'float', default: 1 })
  difficultyScore!: number;

  @Column({ type: 'timestamp', nullable: true })
  lastReviewedAt!: Date | null;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  nextReviewAt!: Date;

  @ManyToOne(() => User, (user) => user.words, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user!: User;

  // Not RESTRICT: deleting an account removes its categories and its words in one statement.
  @ManyToOne(() => Category, (category) => category.words, { onDelete: 'NO ACTION' })
  @JoinColumn({ name: 'categoryId' })
  category!: Category;

  @OneToMany(() => ReviewEvent, (event) => event.word)
  reviewEvents!: ReviewEvent[];
}
