import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { ChatRequestDto } from './dto/chat-request.dto';
import { ChatService } from './chat.service';

@Controller('api/v1/chat')
export class ChatController {
  constructor(private readonly chatService: ChatService) {}
  @Post()
  @HttpCode(HttpStatus.OK)
  async sendMessage(@Body() chatRequest: ChatRequestDto) {
    const response = await this.chatService.chatCompletion(
      chatRequest.prompt,
      chatRequest.sessionId,
    );
    return {
      status: 'success',
      data: {
        response: response,
      },
    };
  }
}
