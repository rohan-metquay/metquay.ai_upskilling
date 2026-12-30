import { Controller, Get, Param, Patch, Post, Put, Query } from '@nestjs/common';
import { UserService } from './user.service.js';
import { User } from './user.model.js';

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
  getUser(@Param('id') id: number): User{
    return this.userService.findOne(id);
  }

  @Post()
  createUser(){
    //create a user 
  }

  @Put(':id')
  updateUser(@Param('id') id: number){
    //update the entire user of id
  }

  @Patch(':id')
  updateUserDetail(@Param('id') id: number){
    //update details of the user of id
  }



}
