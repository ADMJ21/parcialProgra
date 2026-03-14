import { Injectable } from '@nestjs/common';
import { StackItem } from './models/stack-item.model';

@Injectable()
export class StackRepository {
  private stack: StackItem[] = [];

  push(item: StackItem): void {
    this.stack.push(item);
  }

  peek(): StackItem | null {
    if (this.isEmpty()) return null;
    return this.stack[this.stack.length - 1] || null;
  }

  pop(): StackItem | null {
    if (this.isEmpty()) return null;
    return this.stack.pop() || null;
  }

  findAll(): StackItem[] {
    return [...this.stack];
  }

  isEmpty(): boolean {
    return this.stack.length === 0;
  }

  getSize(): number {
    return this.stack.length;
  }
}
