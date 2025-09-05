import { IsEmail, IsString, MinLength, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export const USERNAME_MIN_LENGTH = 2;
export const USERNAME_MAX_LENGTH = 100;
export const USERNAME_PASSWORD_MIN_LENGTH = 8;
export const USERNAME_PASSWORD_MAX_LENGTH = 30;

export class CreateUserDto {
  @ApiProperty({
    description: 'Úser name',
    example: 'Steve Jobs',
    minLength: USERNAME_MIN_LENGTH,
    maxLength: USERNAME_MAX_LENGTH,
  })
  @IsString()
  @MinLength(USERNAME_MIN_LENGTH, { message: 'Name is too short' })
  @MaxLength(USERNAME_MAX_LENGTH, { message: 'Name is too long' })
  name: string;

  @ApiProperty({
    description: 'User email',
    example: 'Steve@mail.com',
  })
  @IsEmail({}, { message: 'Invalid email address' })
  email: string;

  @ApiProperty({
    description: 'User password',
    example: 'Password1234',
    minLength: USERNAME_PASSWORD_MIN_LENGTH,
    maxLength: USERNAME_PASSWORD_MAX_LENGTH,
  })
  @IsString()
  @MinLength(USERNAME_PASSWORD_MIN_LENGTH, { message: 'Password is too short' })
  @MaxLength(USERNAME_PASSWORD_MAX_LENGTH, { message: 'Password is too long' })
  password: string;
}
