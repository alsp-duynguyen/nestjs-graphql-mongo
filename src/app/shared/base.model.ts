import { Prop, Schema } from '@nestjs/mongoose';
import { Field, ObjectType } from '@nestjs/graphql';
import Random from 'meteor-random';

@ObjectType({ isAbstract: true })
@Schema()
export class AbstractModel {
  @Field(() => String)
  @Prop({ type: String, default: () => Random.id() })
  _id: string;

  @Field(() => String, { nullable: true, description: 'account identity' })
  @Prop()
  accountId?: string;

  @Field(() => String, { nullable: true, description: 'account identity' })
  @Prop()
  lastAccountId?: string;

  @Field(() => String, { nullable: true })
  @Prop()
  teamId?: string;

  @Field(() => String, { nullable: true })
  @Prop({ optional: true, default: undefined })
  lastTeamId?: string;

  @Field(() => Date, { nullable: true, description: 'created timestamp' })
  @Prop({ default: () => new Date() })
  createdAt?: Date;

  @Field(() => Date, { nullable: true, description: 'last update timestamp' })
  @Prop({ default: () => new Date() })
  lastUpdatedDate?: Date;

  @Field(() => String, { nullable: true, description: 'created by user' })
  @Prop()
  createdBy?: string;

  @Field(() => String, { nullable: true, description: 'last updated by user' })
  @Prop({ optional: true, default: undefined })
  lastUpdatedBy?: string;

  //@Field(() => String, { nullable: true, description: "created/updated by mobile, web, graphql, ..." })
  @Prop({ optional: true })
  source?: string;
}

@ObjectType({ isAbstract: true })
@Schema()
export class BaseModel extends AbstractModel {
  @Field(() => String, { nullable: true, description: 'the folder location' })
  @Prop({ optional: true, default: undefined })
  path?: string;

  @Field(() => String, { nullable: true })
  @Prop({ optional: true, default: undefined })
  groupId?: string;

  @Field(() => [String], { nullable: true, description: 'the tags' })
  @Prop({ optional: true, default: undefined })
  tags?: string[];

  @Field(() => String, { nullable: true })
  @Prop({ optional: true })
  name?: string;
}
