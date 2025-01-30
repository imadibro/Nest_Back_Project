import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { ObjectId } from 'mongoose';

@Schema()
export class User {
  @Prop({ unique: true, required: true })
  username: string;

  @Prop({ required: false })
  displayName: string;

  @Prop()
  avatarUrl?: string;

  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'UserSetting' })
  setting?: ObjectId;
}

export const UserSchema = SchemaFactory.createForClass(User);

/**
 * ! apres creation nzid UserSchema f userMOdule f imports
 */
