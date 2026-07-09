import { Controller, Get, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';



@Controller('products')
export class ProductsController {


@Get()

@UseGuards(JwtAuthGuard)

findAll(){


return [

{
id:1,
name:'Laptop',
price:1000
},

{
id:2,
name:'Phone',
price:500
}


];


}


}