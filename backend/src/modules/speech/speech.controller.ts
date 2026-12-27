import {
  Controller,
  Get,
  Query,
  Res,
  StreamableFile,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { minutes, Throttle } from '@nestjs/throttler';
import type { Response } from 'express';
import { IsString, Matches, MaxLength } from 'class-validator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { SpeechService } from './speech.service';

class SpeechQueryDto {
  /** Chinese, with the few letters and digits found in words such as 卡拉OK. */
  @IsString()
  @MaxLength(60)
  @Matches(
    /^(?=.*\p{Script=Han})[\p{Script=Han}A-Za-z0-9 ，。？！、；：…·“”（）]+$/u,
  )
  text!: string;
}

@ApiTags('speech')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Throttle({ ip: { limit: 60, ttl: minutes(1) } })
@Controller('speech')
export class SpeechController {
  constructor(private readonly speech: SpeechService) {}

  /** The text read aloud, as a WAV file. */
  @Get()
  async speak(
    @Query() { text }: SpeechQueryDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const sound = await this.speech.speak(text);
    // Set once the sound is there: @Header() would also cache the failures.
    res.setHeader('Cache-Control', 'private, max-age=2592000');
    return new StreamableFile(sound, { type: 'audio/wav' });
  }
}
