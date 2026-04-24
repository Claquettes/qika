import { IsEnum, IsInt, IsOptional, IsString, Max, Min } from 'class-validator';
import { CasinoGame } from '../../database/entities/enums';

export class PlayGameDto {
  @IsEnum(CasinoGame)
  game!: CasinoGame;

  @IsInt()
  @Min(1)
  @Max(10000)
  betChips!: number;

  @IsOptional()
  @IsString()
  selection?: string;
}
