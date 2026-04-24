import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import {
  CasinoGame,
  CasinoTransactionType,
} from './enums';
import { User } from './user.entity';

@Entity('casino_transactions')
export class CasinoTransaction {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  userId!: string;

  @Column({ type: 'enum', enum: CasinoTransactionType })
  type!: CasinoTransactionType;

  @Column({ type: 'enum', enum: CasinoGame, nullable: true })
  game!: CasinoGame | null;

  @Column({ type: 'int', default: 0 })
  chipsAmount!: number;

  @Column({ type: 'float', default: 0 })
  dollarsAmount!: number;

  @Column({ type: 'jsonb', nullable: true })
  metadata!: Record<string, unknown> | null;

  @CreateDateColumn()
  createdAt!: Date;

  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user!: User;
}
