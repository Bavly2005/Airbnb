import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { EnvironmentInterface } from 'src/common/configurations/environment.interface';
import * as bcrypt from 'bcryptjs';
import { Model } from 'mongoose';
import { RefreshToken } from '../schemas/refresh-token.schema';
import { InjectModel } from '@nestjs/mongoose';

@Injectable()
export class GenerateTokensUseCase {
  constructor(
    @InjectModel(RefreshToken.name)
    private readonly refreshTokenModel: Model<RefreshToken>,
    private readonly configService: ConfigService<EnvironmentInterface>,
    private readonly jwtService: JwtService,
  ) {}

  async execute(userId: string) {
    const accessToken = await this.jwtService.signAsync({ userId });
    const refreshToken = await this.jwtService.signAsync(
      { userId, type: 'refresh' },
      { expiresIn: this.configService.getOrThrow('refreshTokenExpireIn') },
    );

    // hash refresh token
    const hashedRefreshToken = await bcrypt.hash(refreshToken, 10);

    // update the refresh token for the userId if not exists create it
    await this.refreshTokenModel.findOneAndUpdate(
      { userId },
      { refreshToken: hashedRefreshToken },
      { returnDocument: 'after', upsert: true },
    );

    return { accessToken, refreshToken };
  }
}
