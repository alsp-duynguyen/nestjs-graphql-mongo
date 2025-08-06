import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { JwtService } from '@nestjs/jwt';
import { Model } from 'mongoose';
import * as bcrypt from 'bcrypt';
import { User, UserDocument } from './schemas/user.schema';
import { RegisterInput, LoginInput, AuthResponse, UserObject } from './dto/auth.dto';

@Injectable()
export class IdmService {
  constructor(
    @InjectModel(User.name) private userModel: Model<UserDocument>,
    private readonly jwtService: JwtService,
  ) {}

  private transformUserToObject(user: UserDocument): UserObject {
    return {
      id: (user._id as any).toString(),
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      role: user.role,
      isActive: user.isActive,
      lastLogin: user.lastLogin,
      createdAt: (user as any).createdAt,
      updatedAt: (user as any).updatedAt,
    };
  }

  async register(registerInput: RegisterInput): Promise<AuthResponse> {
    const existingUser = await this.userModel.findOne({ email: registerInput.email });
    if (existingUser) {
      throw new Error('User already exists');
    }

    const hashedPassword = await bcrypt.hash(registerInput.password, 10);
    const createdUser = new this.userModel({ ...registerInput, password: hashedPassword });
    const savedUser = await createdUser.save();
    const token = this.jwtService.sign({ id: savedUser._id, email: savedUser.email });

    const user = this.transformUserToObject(savedUser);
    return { token, user };
  }

  async login(loginInput: LoginInput): Promise<AuthResponse> {
    const userDocument = await this.userModel.findOne({ email: loginInput.email });
    if (!userDocument || !(await bcrypt.compare(loginInput.password, userDocument.password))) {
      throw new Error('Invalid credentials');
    }

    const token = this.jwtService.sign({ id: userDocument._id, email: userDocument.email });
    userDocument.lastLogin = new Date();
    await userDocument.save();

    const user = this.transformUserToObject(userDocument);
    return { token, user };
  }

  async validateUser(userId: string): Promise<UserObject | null> {
    const user = await this.userModel.findById(userId).exec();
    return user ? this.transformUserToObject(user) : null;
  }
}
