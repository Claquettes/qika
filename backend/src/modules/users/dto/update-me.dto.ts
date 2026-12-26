import { FirstName } from '../../../common/decorators/first-name.decorator';

export class UpdateMeDto {
  @FirstName()
  firstName?: string;
}
