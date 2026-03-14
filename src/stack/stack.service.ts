import { Injectable, NotFoundException } from '@nestjs/common';
import { StackItem } from './models/stack-item.model';
import { StackRepository } from './stack.repository';

@Injectable()
export class StackService {
  constructor(private readonly repository: StackRepository) {}

  push(value: any): any {
    const item = new StackItem(value);
    this.repository.push(item);
    return {
      message: 'Item pushed successfully',
      item,
      size: this.repository.getSize(),
    };
  }

  findAll(): any {
    return {
      message: 'All items retrieved',
      items: this.repository.findAll().reverse(), // Show top first
      size: this.repository.getSize(),
    };
  }

  peek(): any {
    const item = this.repository.peek();
    if (!item) {
      throw new NotFoundException('The stack is empty');
    }
    return {
      message: 'Peek successful',
      item,
    };
  }

  pop(): any {
    const item = this.repository.pop();
    if (!item) {
      throw new NotFoundException('The stack is empty');
    }
    return {
      message: 'Item popped successfully',
      item,
      size: this.repository.getSize(),
    };
  }
}
