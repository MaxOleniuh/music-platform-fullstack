import { resolve } from 'path';

import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { MongooseModule } from '@nestjs/mongoose';
import { TrackModule } from './track/track.module';
import { TrackController } from './track/track.controller';
import { TrackService } from './track/track.service';
import { FileModule } from './file/file.module';
import { FileService } from './file/file.service';
import { ServeStaticModule } from '@nestjs/serve-static';

@Module({
  imports: [
    ServeStaticModule.forRoot({
      rootPath: resolve(__dirname, 'static'),
    }),
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    MongooseModule.forRoot(
      `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASSWORD}@cluster0.dtei8tj.mongodb.net/?appName=${process.env.DB_APP_NAME}`,
    ),
    TrackModule,
    FileModule,
  ],
  controllers: [TrackController],
  providers: [TrackService, FileService],
})
export class AppModule {}
