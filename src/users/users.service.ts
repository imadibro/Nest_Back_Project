import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from 'src/schenas/user.schema';
import { CreateUserDto } from './dto/CreateUsers.dto';
import { UpdatedUserDto } from './dto/UpdatedUser.dto';
import { UserSetting } from 'src/schenas/userSetting.schema';

@Injectable()
export class UserService {
  constructor(
    @InjectModel(User.name) private userRepo: Model<User>,
    @InjectModel(UserSetting.name) private userSettingRep: Model<UserSetting>,
  ) {}

  async creatUser({ setting, ...createUserDto }: CreateUserDto) {
    if (setting) {
      const newSetting = await new this.userSettingRep(setting);
      const savedNewSetting = await newSetting.save();
      const newUser = await new this.userRepo({
        ...createUserDto,
        setting: savedNewSetting._id,
      });
      return await newUser.save();
    }
    const newUser = await new this.userRepo(createUserDto);
    return await newUser.save();
  }

  async getAll() {
    const allUser = await this.userRepo.find();
    return allUser;
  }

  async findOne(id: string) {
    const oneUser = await this.userRepo.findById(id);
    return oneUser;
  }

  async updateUser(id: string, updatedUserDto: UpdatedUserDto) {
    const updateUser = await this.userRepo.findByIdAndUpdate(
      id,
      updatedUserDto,
      { new: true },
    );
    return updateUser.save();
    // await this.userRepo.save(updateUser);
  }
}

/**
 * ? nzid userService f userModule f providers
 */
