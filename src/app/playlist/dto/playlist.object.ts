import { ObjectType, Field, ID } from '@nestjs/graphql';

@ObjectType()
export class PlaylistObject {
  @Field(() => ID)
  id: string;

  @Field()
  name: string;

  @Field({ nullable: true })
  description?: string;

  @Field(() => [String])
  fileAssets: string[];

  @Field()
  isActive: boolean;

  @Field()
  duration: number;

  @Field(() => ID, { nullable: true })
  createdBy?: string;

  @Field(() => ID, { nullable: true })
  updatedBy?: string;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}
