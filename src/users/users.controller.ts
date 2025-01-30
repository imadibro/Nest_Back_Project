import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  UsePipes,
  ValidationPipe,
  HttpException,
} from '@nestjs/common';

import { UserService } from './users.service';
import { CreateUserDto } from './dto/CreateUsers.dto';
import { UpdatedUserDto } from './dto/UpdatedUser.dto';
import mongoose from 'mongoose';

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post()
  @UsePipes(new ValidationPipe())
  create(@Body() createUserDto: CreateUserDto) {
    return this.userService.creatUser(createUserDto);
  }

  @Get()
  findAll() {
    return this.userService.getAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    const isValid = mongoose.isValidObjectId(id);
    if (!isValid) throw new HttpException('ID format not correct', 404);
    return this.userService.findOne(id);
  }

  @Patch(':id')
  @UsePipes(new ValidationPipe())
  async updateUser(
    @Param('id') id: string,
    @Body() updatedUserDto: UpdatedUserDto,
  ) {
    const isValid = mongoose.Types.ObjectId.isValid(id);
    if (!isValid) throw new HttpException('ID format not correct', 404);

    return this.userService.updateUser(id, updatedUserDto);
  }
}
