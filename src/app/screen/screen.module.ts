import { Module } from '@nestjs/common';
import { ScreenService } from './screen.service';
import { ScreenResolver } from './screen.resolver';

@Module({
  providers: [ScreenService, ScreenResolver]
})
export class ScreenModule {}
