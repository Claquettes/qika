import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UpdateMeDto } from './dto/update-me.dto';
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

  async updateMe(userId: string, dto: UpdateMeDto) {
    if (dto.firstName !== undefined) {
      await this.usersRepository.update({ id: userId }, { firstName: dto.firstName || null });
    }
    return this.getMe(userId);
  }

  async getMe(userId: string) {
    const user = await this.usersRepository.findOneByOrFail({ id: userId });
    return {
      id: user.id,
      email: user.email,
      firstName: user.firstName ?? null,
      pointsTotal: user.pointsTotal,
      streakCurrent: user.streakCurrent,
      streakBest: user.streakBest,
    };
  }
}
