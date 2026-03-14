import { Module } from '@nestjs/common';
import { StackService } from './stack.service';
import { StackController } from './stack.controller';
import { StackRepository } from './stack.repository';

@Module({
  providers: [StackService, StackRepository],
  controllers: [StackController],
})
export class StackModule {}
