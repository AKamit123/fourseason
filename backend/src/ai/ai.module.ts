import { Module } from '@nestjs/common';
import { AiService } from './ai.service';
import { AiController } from './ai.controller';
import { ModularMockProvider } from './providers/modular-mock.provider';
import { GeminiImageProvider } from './providers/gemini-image.provider';

@Module({
  providers: [AiService, ModularMockProvider, GeminiImageProvider],
  controllers: [AiController],
  exports: [AiService],
})
export class AiModule {}

