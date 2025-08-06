import { Resolver, Mutation, Args } from '@nestjs/graphql';
import { IdmService } from './idm.service';
import { AuthResponse, LoginInput, RegisterInput } from './dto/auth.dto';

@Resolver(() => AuthResponse)
export class IdmResolver {
  constructor(private readonly idmService: IdmService) {}

  @Mutation(() => AuthResponse)
  register(@Args('registerInput') registerInput: RegisterInput): Promise<AuthResponse> {
    return this.idmService.register(registerInput);
  }

  @Mutation(() => AuthResponse)
  login(@Args('loginInput') loginInput: LoginInput): Promise<AuthResponse> {
    return this.idmService.login(loginInput);
  }
}
