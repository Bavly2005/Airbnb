import { Injectable } from '@nestjs/common';
import { User } from '../schema/user.schema';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { CreateUserDto } from '../dto/create-user.dto';
import { BadRequestException } from 'src/common/error-handeling/custom-exceptions/bad-request.exception';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class CreateUserUseCase {
  constructor(@InjectModel(User.name) private userModel: Model<User>) {}

  async execute(body: CreateUserDto) {
    const existingUserByEmail = await this.userModel.findOne({
      email: body.email,
    });
    if (existingUserByEmail)
      throw new BadRequestException('Email is already existed');

    const existingUserByPhone = await this.userModel.findOne({
      phoneNumber: body.phoneNumber,
    });
    if (existingUserByPhone)
      throw new BadRequestException('Phone is already existed');

    const hashedPassword = await bcrypt.hash(body.password, 10);

    return await this.userModel.create({ ...body, password: hashedPassword });
  }
}
