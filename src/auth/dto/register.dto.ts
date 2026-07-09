import { IsEmail, IsNotEmpty, MinLength } from 'class-validator';

export class RegisterDto {

  @IsNotEmpty({
    message: 'Name kiritilishi kerak',
  })
  name!: string;


  @IsEmail({}, {
    message: 'Email noto‘g‘ri',
  })
  email!: string;


  @MinLength(6, {
    message: 'Password kamida 6 ta belgi bo‘lishi kerak',
  })
  password!: string;

}