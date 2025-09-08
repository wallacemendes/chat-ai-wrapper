import { Injectable } from '@nestjs/common';
import { GptService } from 'src/providers/gpt/gpt.service';
import { SessionsService } from 'src/sessions/sessions.service';

@Injectable()
export class ChatService {
  constructor(
    private sessions: SessionsService,
    private gptService: GptService,
  ) {}

  async chatCompletion(message: string, sessionId: string) {
    const session = this.sessions.getSession(sessionId);
    if (!session) {
      throw new Error(`No active session found for ID ${sessionId}`);
    }
    if (session.provider === 'chat-gpt') {
      return this.gptService.getChatResponse(message, sessionId);
    }
  }
}
