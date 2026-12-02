import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { User } from './schema/user.schema';
import { Model, QueryFilter } from 'mongoose';
import { CreateUserDto } from './dto/create-user.dto';
import { BadRequestException } from 'src/common/error-handeling/custom-exceptions/bad-request.exception';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class UsersService {
  constructor(@InjectModel(User.name) private userModel: Model<User>) {}

  async create(body: CreateUserDto) {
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

  async findOne(query: QueryFilter<User>) {
    return await this.userModel.findOne(query);
  }
}
