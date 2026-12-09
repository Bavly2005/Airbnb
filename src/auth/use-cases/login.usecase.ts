import { Injectable } from '@nestjs/common';
import { LoginDto } from '../dtos/login.dto';
import { UsersService } from 'src/users/users.service';
import { BadRequestException } from 'src/common/error-handeling/custom-exceptions/bad-request.exception';
import { I18nService } from 'nestjs-i18n';
import * as bcrypt from 'bcryptjs';
import { GenerateTokensUseCase } from './generate-tokens.usecase';
import { AuthResponseDto } from '../dtos/auth-response.dto';
import { plainToInstance } from 'class-transformer';

@Injectable()
export class LoginUseCase {
  constructor(
    private readonly usersService: UsersService,
    private readonly i18nService: I18nService,
    private readonly generateTokensUseCase: GenerateTokensUseCase,
  ) {}

  async execute(body: LoginDto): Promise<AuthResponseDto> {
    // find user by email
    const user = await this.usersService.findOne({ email: body.email }); // check if user exists
    if (!user)
      throw new BadRequestException(
        this.i18nService.translate('auth.INVALID_CREDENTIALS'),
      );

    // compare password
    const isPasswordMatched = await bcrypt.compare(
      body.password,
      user.password,
    );
    if (!isPasswordMatched)
      throw new BadRequestException(
        this.i18nService.translate('auth.INVALID_CREDENTIALS'),
      );

    // generate tokens
    const { accessToken, refreshToken } =
      await this.generateTokensUseCase.execute(user._id.toString());

    return plainToInstance(AuthResponseDto, { accessToken, refreshToken });
  }
}
