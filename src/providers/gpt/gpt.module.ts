import { Module } from '@nestjs/common';
import { GptService } from './gpt.service';
import { GptRepository } from './gpt.repository';

@Module({
  providers: [GptService, GptRepository],
  exports: [GptService],
})
export class GptModule {}
