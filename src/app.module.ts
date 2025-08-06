import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModuleConfig } from './app/config/config.config';
import { MongooseConfig } from './app/config/mongoose.config';
import { GraphQLConfig } from './app/config/graphql.config';
import { IdmModule } from './app/idm/idm.module';
import { ScreenModule } from './app/screen/screen.module';
import { FileAssetModule } from './app/file-asset/file-asset.module';
import { PlaylistModule } from './app/playlist/playlist.module';
import { ScheduleModule } from './app/schedule/schedule.module';
import { SettingsModule } from './app/settings/settings.module';
import { LoggerModule } from './app/logger/logger.module';
import { UserModule } from './user/user.module';

@Module({
  imports: [
    ConfigModuleConfig,
    MongooseConfig,
    GraphQLConfig,
    // Feature Modules
    IdmModule,
    ScreenModule,
    FileAssetModule,
    PlaylistModule,
    ScheduleModule,
    SettingsModule,
    LoggerModule,
    UserModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
