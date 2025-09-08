/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { Browser, BrowserContext } from 'playwright';
import { chromium } from 'playwright-extra';
import StealthPlugin from 'puppeteer-extra-plugin-stealth';

chromium.use(StealthPlugin());

@Injectable()
export class BrowserManagerService implements OnModuleInit, OnModuleDestroy {
  private browser: Browser;
  private contexts: Map<string, BrowserContext> = new Map();

  async onModuleInit() {
    this.browser = await chromium.launch({
      headless: false,
    });
  }

  async onModuleDestroy() {
    for (const context of this.contexts.values()) {
      await context.close();
    }
    this.contexts.clear();

    if (this.browser) {
      await this.browser.close();
    }
  }

  async createContext(
    sessionId: string,
    storageState: unknown,
  ): Promise<BrowserContext> {
    if (this.contexts.has(sessionId)) {
      return this.contexts.get(sessionId)!;
    }

    const context = await this.browser.newContext({
      storageState: storageState as any,
      viewport: { width: 1280, height: 720 },
    });

    this.contexts.set(sessionId, context);
    return context;
  }

  getContext(sessionId: string): BrowserContext | undefined {
    return this.contexts.get(sessionId);
  }

  async destroyContext(sessionId: string): Promise<void> {
    const context = this.contexts.get(sessionId);
    if (context) {
      await context.close();
      this.contexts.delete(sessionId);
    }
  }

  getAllContextIds(): string[] {
    return Array.from(this.contexts.keys());
  }
}
