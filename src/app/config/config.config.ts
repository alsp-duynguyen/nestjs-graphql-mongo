import { ConfigModule } from '@nestjs/config';

export const ConfigModuleConfig = ConfigModule.forRoot({
  isGlobal: true,
  envFilePath: '.env',
});
