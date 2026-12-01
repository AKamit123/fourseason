import { Module } from '@nestjs/common';
import { AiService } from './ai.service';
import { AiController } from './ai.controller';
import { ModularMockProvider } from './providers/modular-mock.provider';
import { GeminiImageProvider } from './providers/gemini-image.provider';
import { FreeAiImageProvider } from './providers/free-ai-image.provider';

@Module({
  providers: [AiService, ModularMockProvider, GeminiImageProvider, FreeAiImageProvider],
  controllers: [AiController],
  exports: [AiService],
})
export class AiModule {}

