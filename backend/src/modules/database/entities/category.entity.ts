import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  Unique,
  UpdateDateColumn,
} from 'typeorm';
import { User } from './user.entity';
import { VocabularyWord } from './vocabulary-word.entity';

@Entity('categories')
@Unique(['userId', 'name'])
export class Category {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  /** Owner. Only empty on rows older than private categories: the seed assigns them. */
  @Column({ type: 'uuid', nullable: true })
  userId!: string | null;

  @Column()
  name!: string;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;

  @ManyToOne(() => User, (user) => user.categories, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user!: User;

  @OneToMany(() => VocabularyWord, (word) => word.category)
  words!: VocabularyWord[];
}
