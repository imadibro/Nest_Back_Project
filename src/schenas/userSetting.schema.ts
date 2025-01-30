import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema()
export class UserSetting {
  @Prop()
  receiveNotifications?: boolean;

  @Prop()
  receiveEmailss?: boolean;

  @Prop()
  receiveSMS?: boolean;
}

export const UserSettingSchema = SchemaFactory.createForClass(UserSetting);
