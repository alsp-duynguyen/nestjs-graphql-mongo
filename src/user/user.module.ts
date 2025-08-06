import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { UserResolver } from './user.resolver';
import { UserSchema } from './schema/user.model';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  providers: [UserService, UserResolver],
  exports: [UserService],
  imports: [MongooseModule.forFeature([{ name: 'User', schema: UserSchema }])],
  controllers: [],
})
export class UserModule {}
