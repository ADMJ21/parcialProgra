import { Injectable, NotFoundException } from '@nestjs/common';
import { StackItem } from './models/stack-item.model';

@Injectable()
export class StackService {
  private stack: StackItem[] = [];

  push(value: any): any {
    const item = new StackItem(value);
    this.stack.push(item);
    return {
      message: 'Item pushed successfully',
      item,
      size: this.stack.length,
    };
  }

  findAll(): any {
    return {
      message: 'All items retrieved',
      items: [...this.stack].reverse(), // Show top first
      size: this.stack.length,
    };
  }

  peek(): any {
    if (this.isEmpty()) {
      throw new NotFoundException('The stack is empty');
    }
    return {
      message: 'Peek successful',
      item: this.stack[this.stack.length - 1],
    };
  }

  pop(): any {
    if (this.isEmpty()) {
      throw new NotFoundException('The stack is empty');
    }
    const item = this.stack.pop();
    return {
      message: 'Item popped successfully',
      item,
      size: this.stack.length,
    };
  }

  private isEmpty(): boolean {
    return this.stack.length === 0;
  }
}
