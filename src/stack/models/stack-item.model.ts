export class StackItem {
  value: any;
  timestamp: Date;

  constructor(value: any) {
    this.value = value;
    this.timestamp = new Date();
  }
}
