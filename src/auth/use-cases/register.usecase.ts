import { Injectable } from '@nestjs/common';
import { CreateUserDto } from 'src/users/dto/create-user.dto';
import { UsersService } from 'src/users/users.service';
import { RegisterDto } from '../dtos/register.dto';
import { GenerateTokensUseCase } from './generate-tokens.usecase';

@Injectable()
export class RegisterUseCase {
  constructor(
    private readonly usersService: UsersService,
    private readonly generateTokensUseCase: GenerateTokensUseCase,
  ) {}
  async execute(body: RegisterDto) {
    const createUserDto: CreateUserDto = { ...body };
    const createdUser = await this.usersService.create(createUserDto);
    return await this.generateTokensUseCase.execute(createdUser._id.toString());
  }
}
