import { Injectable, BadRequestException } from '@nestjs/common';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';



interface User {
  id: number;
  name: string;
  email: string;
  password: string;
}



@Injectable()
export class AuthService {


  constructor(
    private jwtService: JwtService,
  ) {}



  private users: User[] = [];



  async register(body: RegisterDto) {


    const existingUser = this.users.find(
      (user: User) => user.email === body.email
    );



    if(existingUser){

      throw new BadRequestException(
        'Email already exists'
      );

    }



    const hashedPassword = await bcrypt.hash(
      body.password,
      10
    );



    const user: User = {

      id: this.users.length + 1,

      name: body.name,

      email: body.email,

      password: hashedPassword,

    };



    this.users.push(user);



    return {

      message: 'User created successfully',

      user: {

        id: user.id,

        name: user.name,

        email: user.email,

      }

    };

  }







  async login(body: LoginDto){


    const user = this.users.find(
      (user: User) => user.email === body.email
    );



    if(!user){

      throw new BadRequestException(
        'User not found'
      );

    }



    const passwordCheck = await bcrypt.compare(

      body.password,

      user.password

    );



    if(!passwordCheck){

      throw new BadRequestException(
        'Password incorrect'
      );

    }




    const token = this.jwtService.sign({

      sub:user.id,

      email:user.email,

    });





    return {


      message:'Login successful',


      access_token: token,


      user:{

        id:user.id,

        name:user.name,

        email:user.email,

      }


    };


  }


}