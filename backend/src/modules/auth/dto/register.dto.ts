import { IsEmail, IsString, MaxLength, MinLength } from 'class-validator';
import { FirstName } from '../../../common/decorators/first-name.decorator';

export class RegisterDto {
  @IsEmail()
  @MaxLength(254)
  email!: string;

  @IsString()
  @MinLength(8)
  // bcrypt ignores everything after 72 bytes.
  @MaxLength(72)
  password!: string;

  @FirstName()
  firstName?: string;
}
