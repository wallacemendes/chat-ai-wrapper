import { Injectable } from '@nestjs/common';
import { BrowserContext, Page } from 'playwright';
import { GptChatPage } from './page-objects/gpt-chat.page';

@Injectable()
export class GptRepository {
  async getChatResponse(
    context: BrowserContext,
    prompt: string,
  ): Promise<string> {
    const page: Page = await context.newPage();
    const gptChatPage = new GptChatPage(page);

    try {
      await gptChatPage.navigateToChatGPT();

      const isLoggedIn = await gptChatPage.isLoggedIn();
      if (!isLoggedIn) {
        throw new Error(
          'User is not logged in to ChatGPT. Please check your session.',
        );
      }

      const response = await gptChatPage.sendPromptAndGetResponse(prompt);

      return response;
    } catch (error) {
      throw new Error(
        `Failed to get ChatGPT response: ${error instanceof Error ? error.message : 'Unknown error'}`,
      );
    } finally {
      await page.close();
    }
  }
}
