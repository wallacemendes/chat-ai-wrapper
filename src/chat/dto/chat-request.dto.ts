import { IsString, IsNotEmpty } from 'class-validator';

export class ChatRequestDto {
  @IsString()
  @IsNotEmpty()
  prompt: string;

  @IsNotEmpty()
  sessionId: string;
}
