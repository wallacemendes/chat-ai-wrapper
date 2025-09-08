import { Injectable, NotFoundException } from '@nestjs/common';
import { BrowserManagerService } from '../../core/browser-manager/browser-manager.service';
import { GptRepository } from './gpt.repository';

@Injectable()
export class GptService {
  constructor(
    private readonly browserManager: BrowserManagerService,
    private readonly gptRepository: GptRepository,
  ) {}

  async getChatResponse(prompt: string, sessionId: string): Promise<string> {
    const context = this.browserManager.getContext(sessionId);

    if (!context) {
      throw new NotFoundException(
        `Session with ID ${sessionId} not found or inactive`,
      );
    }

    return await this.gptRepository.getChatResponse(context, prompt);
  }
}
