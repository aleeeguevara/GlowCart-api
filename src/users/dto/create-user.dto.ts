import {
  IsEmail,
  IsEnum,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';
import type { UserRole } from '../user.entity';

export class CreateUserDto {
  @IsString() @MaxLength(120) name: string;
  @IsEmail() @MaxLength(180) email: string;
  @IsString() @MinLength(6) @MaxLength(64) password: string;
  @IsOptional() @IsEnum(['admin', 'user']) role?: UserRole;
}
