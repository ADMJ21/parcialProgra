import { Controller, Post, Get, Delete, Body } from '@nestjs/common';
import { StackService } from './stack.service';
import { CreateItemDto } from './dto/create-item.dto';

@Controller('stack')
export class StackController {
  constructor(private readonly stackService: StackService) {}

  @Post()
  push(@Body() createItemDto: CreateItemDto) {
    return this.stackService.push(createItemDto.value);
  }

  @Get()
  findAll() {
    return this.stackService.findAll();
  }

  @Get('peek')
  peek() {
    return this.stackService.peek();
  }

  @Delete()
  pop() {
    return this.stackService.pop();
  }
}
