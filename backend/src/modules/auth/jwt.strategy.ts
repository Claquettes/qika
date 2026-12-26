import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { InjectRepository } from '@nestjs/typeorm';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { Repository } from 'typeorm';
import { getJwtSecret } from '../../config';
import { User } from '../database/entities/user.entity';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey: getJwtSecret(),
      ignoreExpiration: false,
      algorithms: ['HS256'],
    });
  }

  /** A token outlives its account by up to 7 days: it must stop working right away. */
  async validate(payload: { sub: string; email: string }) {
    if (!(await this.usersRepository.existsBy({ id: payload.sub }))) {
      throw new UnauthorizedException();
    }
    return { sub: payload.sub, email: payload.email };
  }
}
