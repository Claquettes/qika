import { IsString, MinLength } from 'class-validator';

export class UpsertCategoryDto {
  @IsString()
  @MinLength(1)
  name!: string;
}
