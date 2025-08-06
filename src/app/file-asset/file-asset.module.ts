import { Module } from '@nestjs/common';
import { FileAssetService } from './file-asset.service';
import { FileAssetResolver } from './file-asset.resolver';

@Module({
  providers: [FileAssetService, FileAssetResolver]
})
export class FileAssetModule {}
