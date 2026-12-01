import { Injectable } from '@nestjs/common';
import { RegisterDto } from './dtos/register.dto';
import { UsersService } from 'src/users/users.service';
import { CreateUserDto } from 'src/users/dto/create-user.dto';

@Injectable()
export class AuthService {
  constructor(private readonly usersService: UsersService) {}

  async register(body: RegisterDto) {
    // 1) Create User
    const createUserDto: CreateUserDto = { ...body };
    await this.usersService.create(createUserDto);
    // 2) Generate token
    // 3) Return Token
  }
}
