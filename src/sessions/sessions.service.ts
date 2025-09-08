import { Injectable } from '@nestjs/common';
import { BrowserManagerService } from '../core/browser-manager/browser-manager.service';
import { CreateSessionDto } from './dto/create-session.dto';
import { randomUUID } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { CredentialData } from 'src/common/interfaces/credential-data.interface';

interface Session {
  sessionId: string;
  provider: string;
  storageState: unknown;
  createdAt: Date;
  status: 'active' | 'inactive';
}

@Injectable()
export class SessionsService {
  private sessions: Map<string, Session> = new Map();
  private readonly sessionDir =
    process.env.SESSION_DIR || path.join(process.cwd(), 'playwright', '.auth');

  constructor(private readonly browserManager: BrowserManagerService) {}

  private getSessionData(credentialId: string): CredentialData | null {
    if (!fs.existsSync(this.sessionDir)) {
      return null;
    }
    try {
      const filename = `${credentialId}.json`;
      const filePath = path.join(this.sessionDir, filename);

      const fileContent = fs.readFileSync(filePath, 'utf-8');
      const data = JSON.parse(fileContent) as CredentialData;
      return data;
    } catch (error) {
      console.error(
        `Error reading session data for credential ${credentialId}:`,
        error,
      );
      return null;
    }
  }

  async createSession(createSessionDto: CreateSessionDto): Promise<{
    sessionId: string;
    status: string;
  }> {
    const sessionData = this.getSessionData(createSessionDto.credentialId);
    if (!sessionData) {
      throw new Error(
        `No session data found for credential ID ${createSessionDto.credentialId}`,
      );
    }
    const sessionId = `session-${sessionData.provider}-${randomUUID()}`;

    const session: Session = {
      sessionId,
      provider: sessionData.provider,
      storageState: sessionData.storageState,
      createdAt: new Date(),
      status: 'active',
    };

    this.sessions.set(sessionId, session);

    await this.browserManager.createContext(
      sessionId,
      sessionData.storageState,
    );

    return {
      sessionId,
      status: 'created',
    };
  }

  getAllSessions(): Session[] {
    return Array.from(this.sessions.values());
  }

  getSession(sessionId: string): Session | undefined {
    return this.sessions.get(sessionId);
  }

  async deleteSession(sessionId: string): Promise<boolean> {
    const session = this.sessions.get(sessionId);
    if (!session) {
      return false;
    }

    await this.browserManager.destroyContext(sessionId);
    this.sessions.delete(sessionId);

    return true;
  }

  isSessionActive(sessionId: string): boolean {
    const session = this.sessions.get(sessionId);
    return session?.status === 'active' || false;
  }
}
