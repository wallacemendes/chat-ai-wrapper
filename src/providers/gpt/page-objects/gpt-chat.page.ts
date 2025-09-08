import { Page, Locator } from 'playwright';

export class GptChatPage {
  private readonly page: Page;
  private readonly promptInput: Locator;
  private readonly sendButton: Locator;
  private readonly responseContainer: Locator;
  private readonly loadingIndicator: Locator;

  constructor(page: Page) {
    this.page = page;
    this.promptInput = page.locator('#prompt-textarea');
    this.sendButton = page.getByTestId('send-button');
    this.responseContainer = page
      .locator('[data-message-author-role="assistant"]')
      .last();
    this.loadingIndicator = page.locator('[data-testid="loading-indicator"]');
  }

  async navigateToChatGPT(): Promise<void> {
    await this.page.goto('https://chatgpt.com', {
      waitUntil: 'networkidle',
    });
  }

  async fillPromptInput(text: string): Promise<void> {
    await this.promptInput.fill(text);
  }

  async clickSendButton(): Promise<void> {
    await this.sendButton.click();
  }

  async waitForResponse(): Promise<void> {
    await this.page.waitForLoadState('networkidle');

    await this.loadingIndicator.waitFor({ state: 'hidden', timeout: 60000 });

    await this.responseContainer.waitFor({ state: 'visible', timeout: 60000 });
  }

  async getLatestResponse(): Promise<string> {
    const responseElement = this.responseContainer;
    await responseElement.waitFor({ state: 'visible' });

    const textContent = await responseElement.innerText();
    return textContent.trim();
  }

  async sendPromptAndGetResponse(prompt: string): Promise<string> {
    await this.fillPromptInput(prompt);
    await this.clickSendButton();
    await this.page.waitForTimeout(3000); // Wait for 3 seconds to ensure the prompt is registered
    return await this.getLatestResponse();
  }

  async isLoggedIn(): Promise<boolean> {
    try {
      await this.promptInput.waitFor({ state: 'visible', timeout: 5000 });
      return true;
    } catch {
      return false;
    }
  }
}
