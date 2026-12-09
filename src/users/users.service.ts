import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { User } from './schema/user.schema';
import { Model, QueryFilter } from 'mongoose';
import { CreateUserDto } from './dto/create-user.dto';
import { BadRequestException } from 'src/common/error-handeling/custom-exceptions/bad-request.exception';
import * as bcrypt from 'bcryptjs';
import { CreateUserUseCase } from './use-cases/create-user.usecase';
import { FindOneUserUseCase } from './use-cases/findone-user.usecase';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name) private userModel: Model<User>,
    private readonly createUserUseCase: CreateUserUseCase,
    private readonly findOneUserUseCase: FindOneUserUseCase,
  ) {}

  async create(body: CreateUserDto) {
    return this.createUserUseCase.execute(body);
  }

  async findOne(query: QueryFilter<User>) {
    return this.findOneUserUseCase.execute(query);
  }
}
