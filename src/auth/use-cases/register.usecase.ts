import { Injectable } from '@nestjs/common';
import { CreateUserDto } from 'src/users/dto/create-user.dto';
import { UsersService } from 'src/users/users.service';
import { RegisterDto } from '../dtos/register.dto';
import { GenerateTokensUseCase } from './generate-tokens.usecase';
import { AuthResponseDto } from '../dtos/auth-response.dto';
import { plainToInstance } from 'class-transformer';

@Injectable()
export class RegisterUseCase {
  constructor(
    private readonly usersService: UsersService,
    private readonly generateTokensUseCase: GenerateTokensUseCase,
  ) {}
  async execute(body: RegisterDto): Promise<AuthResponseDto> {
    const createUserDto: CreateUserDto = { ...body };

    const createdUser = await this.usersService.create(createUserDto);

    const { accessToken, refreshToken } =
      await this.generateTokensUseCase.execute(createdUser._id.toString());

    return plainToInstance(AuthResponseDto, { accessToken, refreshToken });
  }
}
