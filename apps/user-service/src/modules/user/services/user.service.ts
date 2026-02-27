import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from '../schema/user.schema';

@Injectable()
export class UserService {
  constructor(
    @InjectModel(User.name)
    private userModel: Model<User>,
  ) {}

  async create(dto: any) {
    const newUser = new this.userModel(dto);
    return newUser.save();  // ✅ THIS IS REQUIRED
  }

  async findAll() {
    return this.userModel.find();
  }
}