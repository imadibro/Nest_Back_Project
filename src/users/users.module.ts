import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { User, UserSchema } from 'src/schenas/user.schema';
import { UserService } from './users.service';
import { UserController } from './users.controller';
import { UserSetting, UserSettingSchema } from 'src/schenas/userSetting.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: User.name,
        schema: UserSchema,
      },
      {
        name: UserSetting.name,
        schema: UserSettingSchema,
      },
    ]),
  ],
  providers: [UserService],
  controllers: [UserController],
})
export class UsersModule {}
