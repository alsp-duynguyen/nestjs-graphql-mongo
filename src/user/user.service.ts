import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';

@Injectable()
export class UserService {
  constructor(@InjectModel('User') private userModel: any) {
    // Initialization logic if needed
  }

  async registerUser(userData: any) {
    const newUser = await this.userModel.create(userData);
    // Additional logic such as sending a welcome email can be added here
    return newUser;
  }
}
