import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { Field, ObjectType } from '@nestjs/graphql';
import { AbstractModel } from 'src/app/shared/base.model';
@ObjectType()
export class UserEmail {
  @Field({ nullable: true })
  @Prop()
  address: string;

  @Prop({ default: false })
  verified: boolean;
}
@ObjectType()
export class UserProfile {
  @Field({ nullable: true })
  @Prop({ optional: true })
  firstName: string;

  @Field({ nullable: true })
  @Prop({ optional: true })
  lastName: string;

  @Field({ nullable: true })
  @Prop({ optional: true })
  phoneNumber: string;

  @Field({ nullable: true })
  @Prop({ optional: true })
  title: string;

  @Field({ nullable: true })
  @Prop({ optional: true })
  adress1: string;

  @Field({ nullable: true })
  @Prop({ optional: true })
  adress2: string;

  @Field({ nullable: true })
  @Prop({ optional: true })
  city: string;

  @Field({ nullable: true })
  @Prop({ optional: true })
  zipcode: string;

  @Field({ nullable: true })
  @Prop({ optional: true })
  state: string;

  @Field({ nullable: true })
  @Prop({ optional: true })
  country: string;

  @Field({ nullable: true })
  @Prop({ optional: true })
  language: string;
}
@ObjectType()
@Schema({ strict: true, versionKey: false, collection: 'users' })
export class User extends AbstractModel {
  @Prop({ optional: true })
  uid: string; // firebase user_id

  @Prop({ optional: true })
  username: string;

  @Prop({ optional: true, default: undefined })
  teamIds: string[];

  @Field(() => UserProfile, { nullable: true })
  @Prop()
  profile: UserProfile;

  @Field(() => [UserEmail], { nullable: true })
  @Prop({ optional: true, default: undefined })
  emails: UserEmail[];

  @Prop({ optional: true, default: undefined })
  registered_emails: UserEmail[];

  @Prop({ type: Object, optional: true })
  services: Record<string, any>;

  @Prop({ optional: true })
  actionCount: number;

  @Prop({ optional: true, default: undefined })
  verified: boolean;

  @Prop({ optional: true, default: undefined })
  passwordChangeRequire: boolean;

  @Prop({ type: Object, optional: true })
  multiFactorConfig?: Record<string, any>;

  @Prop({ type: [Object], optional: true })
  backupCodes?: Record<string, any>[];

  @Prop({ type: [Object], optional: true })
  shareLinkAccess?: Record<string, any>[];

  @Prop({ optional: true })
  active: boolean;

  @Prop({ optional: true })
  inviteUserId: string;
}

export type UserDocument = User & Document;

export const UserSchema = SchemaFactory.createForClass(User);
