import { IsEmail, IsNotEmpty, MinLength } from 'class-validator';

export class LoginDto {

  @IsEmail({}, {
    message: 'Email noto‘g‘ri',
  })
  email!: string;


  @IsNotEmpty({
    message: 'Password kiritilishi kerak',
  })
  @MinLength(6, {
    message: 'Password kamida 6 ta belgi bo‘lishi kerak',
  })
  password!: string;

}