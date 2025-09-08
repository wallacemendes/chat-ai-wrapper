import { Module } from '@nestjs/common';
import { ChatController } from './chat.controller';
import { ChatService } from './chat.service';
import { SessionsModule } from 'src/sessions/sessions.module';
import { GptModule } from 'src/providers/gpt/gpt.module';

@Module({
  imports: [SessionsModule, GptModule],
  controllers: [ChatController],
  providers: [ChatService],
})
export class ChatModule {}
