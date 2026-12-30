import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service.js';
import { get } from 'http';
import { UserService } from './user-module/user.service.js';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService, private readonly userService: UserService) {}

  @Get("/greeting")
  getHello(): string {
    return this.appService.getHello();
  }

  @Get("/users")
  getUserName(): {id: number, name: string}[]{
    return this.userService.findAll();
  }
}
