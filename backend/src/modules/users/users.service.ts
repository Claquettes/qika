import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../database/entities/user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
  ) {}

  async deleteMe(userId: string) {
    await this.usersRepository.delete({ id: userId });
  }

  async getMe(userId: string) {
    const user = await this.usersRepository.findOneByOrFail({ id: userId });
    return {
      id: user.id,
      email: user.email,
      pointsTotal: user.pointsTotal,
      chipsBalance: user.chipsBalance,
      dollarsBalance: user.dollarsBalance,
      streakCurrent: user.streakCurrent,
      streakBest: user.streakBest,
    };
  }
}
