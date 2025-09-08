import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CoreModule } from './core/core.module';
import { ChatModule } from './chat/chat.module';
import { SessionsModule } from './sessions/sessions.module';
import { GptModule } from './providers/gpt/gpt.module';

@Module({
  imports: [CoreModule, ChatModule, SessionsModule, GptModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
