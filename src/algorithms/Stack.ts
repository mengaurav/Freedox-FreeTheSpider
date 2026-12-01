/**
 * Custom Stack Implementation for FREEDOX
 * Demonstrates LIFO (Last-In, First-Out) principle.
 * Designed strictly using an underlying array and explicit stack operations.
 */
export class Stack<T> {
  private items: T[];
  private capacity: number;

  constructor(capacity: number = 1000) {
    this.items = [];
    this.capacity = capacity;
  }

  /**
   * PUSH: Adds an element onto the top of the stack.
   * Time Complexity: O(1)
   */
  public push(item: T): void {
    if (this.isFull()) {
      throw new Error("Stack Overflow: Maximum capacity reached.");
    }
    this.items.push(item);
  }

  /**
   * POP: Removes and returns the top element from the stack.
   * Time Complexity: O(1)
   * Returns undefined if stack is empty.
   */
  public pop(): T | undefined {
    if (this.isEmpty()) {
      return undefined;
    }
    return this.items.pop();
  }

  /**
   * PEEK: Returns the top element without removing it.
   * Time Complexity: O(1)
   */
  public peek(): T | undefined {
    if (this.isEmpty()) {
      return undefined;
    }
    return this.items[this.items.length - 1];
  }

  /**
   * ISEMPTY: Checks if the stack contains no elements.
   * Time Complexity: O(1)
   */
  public isEmpty(): boolean {
    return this.items.length === 0;
  }

  /**
   * ISFULL: Checks if the stack has reached its maximum defined capacity.
   * Time Complexity: O(1)
   */
  public isFull(): boolean {
    return this.items.length >= this.capacity;
  }

  /**
   * SIZE: Returns the current number of elements in the stack.
   * Time Complexity: O(1)
   */
  public size(): number {
    return this.items.length;
  }

  /**
   * CLEAR: Empties the stack.
   */
  public clear(): void {
    this.items = [];
  }

  /**
   * TOARRAY: Returns a shallow copy of items from bottom (index 0) to top (last index).
   * Useful for visualization and UI rendering without mutating the stack.
   */
  public toArray(): T[] {
    return [...this.items];
  }

  /**
   * CLONE: Creates a clone of this stack with identical items.
   */
  public clone(): Stack<T> {
    const newStack = new Stack<T>(this.capacity);
    for (const item of this.items) {
      newStack.push(item);
    }
    return newStack;
  }
}
