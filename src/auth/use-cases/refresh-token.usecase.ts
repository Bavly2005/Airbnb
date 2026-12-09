import { Injectable } from '@nestjs/common';
import { RefreshTokenDto } from '../dtos/refresh-token.dto';
import { JwtService } from '@nestjs/jwt';
import { BadRequestException } from 'src/common/error-handeling/custom-exceptions/bad-request.exception';
import { ForbiddenException } from 'src/common/error-handeling/custom-exceptions/forbidden.exception';
import { RefreshToken } from '../schemas/refresh-token.schema';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import * as bcrypt from 'bcryptjs';
import { GenerateTokensUseCase } from './generate-tokens.usecase';
import { AuthResponseDto } from '../dtos/auth-response.dto';
import { plainToInstance } from 'class-transformer';

@Injectable()
export class RefreshTokenUseCase {
  constructor(
    @InjectModel(RefreshToken.name)
    private refreshTokenModel: Model<RefreshToken>,
    private readonly jwtService: JwtService,
    private readonly generateTokensUseCase: GenerateTokensUseCase,
  ) {}

  async execute(body: RefreshTokenDto): Promise<AuthResponseDto> {
    type RefreshTokenPayload = { userId: string; type: string };
    let decodedToken: RefreshTokenPayload;
    try {
      // verify refresh token
      decodedToken = await this.jwtService.verify<RefreshTokenPayload>(
        body.refreshToken,
      );
      if (decodedToken.type !== 'refresh') {
        throw new BadRequestException('Invalid refresh token');
      }
    } catch {
      throw new ForbiddenException('Invalid refresh token');
      403;
    }

    // find refresh token from DB
    const refreshTokenDoc = await this.refreshTokenModel.findOne({
      userId: decodedToken.userId,
    });

    if (!refreshTokenDoc) throw new ForbiddenException('Invalid refresh token');

    // compare refresh token with hashed refreshed token
    const isRefreshTokenMatched = await bcrypt.compare(
      body.refreshToken,
      refreshTokenDoc.refreshToken,
    );
    if (!isRefreshTokenMatched)
      throw new ForbiddenException('Invalid refresh token');

    // generate new tokens
    const { accessToken, refreshToken } =
      await this.generateTokensUseCase.execute(refreshTokenDoc.userId);

    return plainToInstance(AuthResponseDto, { accessToken, refreshToken });
  }
}
