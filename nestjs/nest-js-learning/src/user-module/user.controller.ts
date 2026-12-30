import { Body, Controller, Get, Header, HttpCode, Param, Patch, Post, Put, Query } from '@nestjs/common';
import { UserService } from './user.service.js';
import { User } from './user.model.js';
import { UserDto } from './user.dto.js';

@Controller("api/vi/users")
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  getUsers(@Query('pageNo') pageNo: number,
           @Query('limit') limit: number,
          ): {id: number, name: string}[]{
    return this.userService.findAll();
  } 

  @Get(':id')
  @HttpCode(200)                              //to explicitly set the status codes
  getUser(@Param('id') id: number): User{
    return this.userService.findOne(id);
  }

  @Post()
  @HttpCode(201)
  @Header('X-Custom-Key', 'key-value')        //set custom headers  
  createUser(@Body() userDto: UserDto){
    //create a user 
  }

  @Put(':id')
  updateUser(@Param('id') id: number){
    //update the entire user of id
  }

  @Patch(':id')
  updateUserDetail(@Body('name') name: string, @Param('id') id: number){
    //update details of the user of id
  }



}
