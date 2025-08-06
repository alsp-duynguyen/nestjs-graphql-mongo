import { Test, TestingModule } from '@nestjs/testing';
import { IdmResolver } from './idm.resolver';

describe('IdmResolver', () => {
  let resolver: IdmResolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [IdmResolver],
    }).compile();

    resolver = module.get<IdmResolver>(IdmResolver);
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
