import { IsEmail, IsString, MinLength } from 'class-validator';

export class CreateUserDto {
  @IsString()
  @MinLength(2)
  name: string;

  @IsEmail()
  email: string;

  // BUG: 60 caracteres mínimo es demasiado, nadie va a poder registrarse.
  @IsString()
  @MinLength(60)
  password: string;
}
