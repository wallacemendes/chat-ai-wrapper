import {
  Controller,
  Post,
  Get,
  Delete,
  Body,
  Param,
  HttpCode,
  HttpStatus,
  NotFoundException,
} from '@nestjs/common';
import { SessionsService } from './sessions.service';
import { CreateSessionDto } from './dto/create-session.dto';

@Controller('api/v1/sessions')
export class SessionsController {
  constructor(private readonly sessionsService: SessionsService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async createSession(@Body() createSessionDto: CreateSessionDto) {
    const result = await this.sessionsService.createSession(createSessionDto);

    return {
      status: 'success',
      data: result,
    };
  }

  @Get()
  getAllSessions() {
    const sessions = this.sessionsService.getAllSessions();

    return {
      status: 'success',
      data: {
        sessions: sessions.map((session) => ({
          sessionId: session.sessionId,
          provider: session.provider,
          createdAt: session.createdAt,
          status: session.status,
        })),
      },
    };
  }

  @Delete(':sessionId')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteSession(@Param('sessionId') sessionId: string) {
    const deleted = await this.sessionsService.deleteSession(sessionId);

    if (!deleted) {
      throw new NotFoundException(`Session with ID ${sessionId} not found`);
    }
  }
}
