import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { compare, hash, hashSync } from 'bcryptjs';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { HSK_THEMES } from '../chinese-dictionary/hsk/types';
import { Category } from '../database/entities/category.entity';
import { User } from '../database/entities/user.entity';

const PUBLIC_FIELDS = [
  'id',
  'email',
  'firstName',
  'pointsTotal',
  'streakCurrent',
  'streakBest',
] as const;

const UNKNOWN_USER_HASH = hashSync('unknown user', 10);

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
    @InjectRepository(Category)
    private readonly categoriesRepository: Repository<Category>,
    private readonly jwtService: JwtService,
  ) {}

  private async issueToken(user: User) {
    const accessToken = await this.jwtService.signAsync({
      sub: user.id,
      email: user.email,
    });
    return {
      accessToken,
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName ?? null,
        pointsTotal: user.pointsTotal,
        streakCurrent: user.streakCurrent,
        streakBest: user.streakBest,
      },
    };
  }

  async login(email: string, password: string) {
    const user = await this.usersRepository.findOne({
      // Registration stores the address in lower case.
      where: [{ email }, { email: email.toLowerCase() }],
      select: [...PUBLIC_FIELDS, 'passwordHash'],
    });
    // Same work whether or not the account exists, so that timing does not reveal it.
    const ok = await compare(password, user?.passwordHash ?? UNKNOWN_USER_HASH);
    if (!user || !ok) {
      throw new UnauthorizedException('Invalid credentials');
    }

    return this.issueToken(user);
  }

  async register(email: string, password: string, firstName?: string) {
    const normalizedEmail = email.trim().toLowerCase();
    const existing = await this.usersRepository.findOne({
      where: { email: normalizedEmail },
    });
    if (existing) {
      throw new ConflictException('Email already registered');
    }

    const passwordHash = await hash(password, 10);
    const user = await this.usersRepository.save(
      this.usersRepository.create({
        email: normalizedEmail,
        passwordHash,
        firstName: firstName || null,
      }),
    );
    await this.categoriesRepository.save(
      HSK_THEMES.map((name) => this.categoriesRepository.create({ name, userId: user.id })),
    );

    return this.issueToken(user);
  }
}
