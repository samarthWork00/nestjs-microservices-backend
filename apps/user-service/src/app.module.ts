/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './modules/user/user.module';

@Module({
 imports: [
  MongooseModule.forRoot('mongodb://localhost:27017/golo-user'),
  UserModule,
],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
