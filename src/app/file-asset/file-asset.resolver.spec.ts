import { Test, TestingModule } from '@nestjs/testing';
import { FileAssetResolver } from './file-asset.resolver';

describe('FileAssetResolver', () => {
  let resolver: FileAssetResolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [FileAssetResolver],
    }).compile();

    resolver = module.get<FileAssetResolver>(FileAssetResolver);
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
