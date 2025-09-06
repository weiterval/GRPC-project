import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ClientModule } from './client/client.module';
import { DemoService } from './demo.service';

@Module({
  imports: [ClientModule],
  controllers: [AppController],
  providers: [AppService, DemoService],
})
export class AppModule {} 