// import { Controller } from '@nestjs/common';

// @Controller('users')
// export class UsersController {}

import {
  Body,
  Controller,
  Get,
  Post,
  Param,
  Delete,
} from '@nestjs/common'
import { UsersService } from './users.service'

@Controller('users')
export class UsersController {
  constructor(
    private usersService: UsersService,
  ) {}

  @Get()
  getUsers() {
    return this.usersService.getUsers()
  }

  @Get(':id')
  getUserById(@Param('id') id: string) {
    return this.usersService.getUserById(Number(id))
  }

  @Post()
  createUser(@Body() body: any) {
    return this.usersService.createUser(body)
  }

  @Delete(':id')
  deleteUser(@Param('id') id: string) {
    return this.usersService.deleteUser(Number(id))
  }
}