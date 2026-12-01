import { Position, MazeCell, StackOperationLog } from '../types/game';
import { Stack } from './Stack';

export interface DFSStepResult {
  spiderPos: Position;
  stackSnapshot: Position[];
  visitedSet: Set<string>;
  deadEndSet: Set<string>;
  lastOp: StackOperationLog | null;
  isFinished: boolean;
  isDeadEnd: boolean;
  statusText: string;
}

export class DFSSolver {
  private stack: Stack<Position>;
  private grid: MazeCell[][];
  private rows: number;
  private cols: number;
  private start: Position;
  private exit: Position;
  private visited: boolean[][];
  private deadEnds: Set<string>;
  private operationCount: number = 0;
  private maxStackSize: number = 0;
  private isInitialized: boolean = false;
  private isComplete: boolean = false;

  constructor(grid: MazeCell[][], start: Position, exit: Position) {
    this.grid = grid;
    this.rows = grid.length;
    this.cols = grid[0].length;
    this.start = start;
    this.exit = exit;
    this.stack = new Stack<Position>(this.rows * this.cols + 10);
    this.visited = Array.from({ length: this.rows }, () => Array(this.cols).fill(false));
    this.deadEnds = new Set<string>();
  }

  /**
   * Initializes the solver by pushing the start cell onto the stack.
   */
  public init(): DFSStepResult {
    this.stack.clear();
    this.deadEnds.clear();
    for (let r = 0; r < this.rows; r++) {
      for (let c = 0; c < this.cols; c++) {
        this.visited[r][c] = false;
      }
    }

    // Rule 1 & 2: Place spider at start A and PUSH onto stack
    this.stack.push(this.start);
    this.visited[this.start.row][this.start.col] = true;
    this.maxStackSize = 1;
    this.isInitialized = true;
    this.isComplete = false;
    this.operationCount = 1;

    const op: StackOperationLog = {
      id: `op-${this.operationCount}`,
      type: 'PUSH',
      position: { ...this.start },
      timestamp: Date.now(),
      message: `Initial PUSH: Spider enters Start cell (${this.start.row}, ${this.start.col})`,
    };

    return {
      spiderPos: { ...this.start },
      stackSnapshot: this.stack.toArray(),
      visitedSet: this.getVisitedPositionsSet(),
      deadEndSet: new Set(this.deadEnds),
      lastOp: op,
      isFinished: false,
      isDeadEnd: false,
      statusText: `PUSH (${this.start.row}, ${this.start.col}) - Started at position A`,
    };
  }

  /**
   * Executes exactly one iterative DFS step.
   * Following the exact rules:
   * 1. Look at top of stack (peek).
   * 2. If it's exit B -> Finished!
   * 3. Find unvisited neighbouring cell with no wall in between.
   * 4. If valid neighbour exists:
   *    - Move spider into that cell
   *    - PUSH it onto the stack
   *    - Mark visited
   * 5. If no unvisited neighbour exists:
   *    - POP current cell from stack
   *    - Mark as dead end (red)
   *    - Move spider back to new top of stack (previous cell)
   */
  public step(): DFSStepResult {
    if (!this.isInitialized) {
      return this.init();
    }

    if (this.stack.isEmpty()) {
      return {
        spiderPos: this.start,
        stackSnapshot: [],
        visitedSet: this.getVisitedPositionsSet(),
        deadEndSet: new Set(this.deadEnds),
        lastOp: null,
        isFinished: true,
        isDeadEnd: true,
        statusText: 'No solution found - Stack is empty',
      };
    }

    const current = this.stack.peek()!;

    // Check if exit is reached
    if (current.row === this.exit.row && current.col === this.exit.col) {
      this.isComplete = true;
      return {
        spiderPos: current,
        stackSnapshot: this.stack.toArray(),
        visitedSet: this.getVisitedPositionsSet(),
        deadEndSet: new Set(this.deadEnds),
        lastOp: null,
        isFinished: true,
        isDeadEnd: false,
        statusText: `EXIT REACHED! Spider is free at (${current.row}, ${current.col})`,
      };
    }

    // Look for unvisited neighbouring cell without wall
    const nextNeighbor = this.findUnvisitedNeighbor(current);

    if (nextNeighbor) {
      // PUSH branch
      this.stack.push(nextNeighbor);
      this.visited[nextNeighbor.row][nextNeighbor.col] = true;
      this.operationCount++;
      if (this.stack.size() > this.maxStackSize) {
        this.maxStackSize = this.stack.size();
      }

      const op: StackOperationLog = {
        id: `op-${this.operationCount}`,
        type: 'PUSH',
        position: { ...nextNeighbor },
        timestamp: Date.now(),
        message: `PUSH: Moved forward to (${nextNeighbor.row}, ${nextNeighbor.col})`,
      };

      const isExit = nextNeighbor.row === this.exit.row && nextNeighbor.col === this.exit.col;
      if (isExit) {
        this.isComplete = true;
      }

      return {
        spiderPos: { ...nextNeighbor },
        stackSnapshot: this.stack.toArray(),
        visitedSet: this.getVisitedPositionsSet(),
        deadEndSet: new Set(this.deadEnds),
        lastOp: op,
        isFinished: isExit,
        isDeadEnd: false,
        statusText: isExit
          ? `VICTORY! Spider reached exit (${nextNeighbor.row}, ${nextNeighbor.col})`
          : `PUSH (${nextNeighbor.row}, ${nextNeighbor.col}) onto stack. Exploring path.`,
      };
    } else {
      // Dead End reached: no unvisited neighbours.
      // Rule 6: POP the current cell and backtrack!
      const popped = this.stack.pop();
      this.operationCount++;

      if (popped) {
        const deadEndKey = `${popped.row},${popped.col}`;
        this.deadEnds.add(deadEndKey);
      }

      const previousCell = this.stack.peek();
      const returnPos = previousCell ? { ...previousCell } : this.start;

      const op: StackOperationLog = {
        id: `op-${this.operationCount}`,
        type: 'POP',
        position: popped ? { ...popped } : { ...current },
        timestamp: Date.now(),
        message: popped
          ? `POP: Dead end at (${popped.row}, ${popped.col})! Backtracking to (${returnPos.row}, ${returnPos.col})`
          : 'POP: Backtracking',
      };

      return {
        spiderPos: returnPos,
        stackSnapshot: this.stack.toArray(),
        visitedSet: this.getVisitedPositionsSet(),
        deadEndSet: new Set(this.deadEnds),
        lastOp: op,
        isFinished: this.stack.isEmpty(),
        isDeadEnd: true,
        statusText: `POP (${current.row}, ${current.col}) - DEAD END! Backtracked to (${returnPos.row}, ${returnPos.col})`,
      };
    }
  }

  /**
   * Directional neighbor search: Up, Right, Down, Left.
   * Validates grid boundaries, open walls, and visited status.
   */
  private findUnvisitedNeighbor(pos: Position): Position | null {
    const cell = this.grid[pos.row][pos.col];
    const candidates: { dr: number; dc: number; wall: keyof MazeCell['walls'] }[] = [
      { dr: 0, dc: 1, wall: 'right' }, // Right
      { dr: 1, dc: 0, wall: 'bottom' }, // Down
      { dr: 0, dc: -1, wall: 'left' }, // Left
      { dr: -1, dc: 0, wall: 'top' }, // Up
    ];

    for (const { dr, dc, wall } of candidates) {
      if (!cell.walls[wall]) {
        const nr = pos.row + dr;
        const nc = pos.col + dc;

        if (
          nr >= 0 &&
          nr < this.rows &&
          nc >= 0 &&
          nc < this.cols &&
          !this.visited[nr][nc]
        ) {
          return { row: nr, col: nc };
        }
      }
    }

    return null;
  }

  private getVisitedPositionsSet(): Set<string> {
    const set = new Set<string>();
    for (let r = 0; r < this.rows; r++) {
      for (let c = 0; c < this.cols; c++) {
        if (this.visited[r][c]) {
          set.add(`${r},${c}`);
        }
      }
    }
    return set;
  }

  public getStack(): Stack<Position> {
    return this.stack;
  }

  public getMaxStackSize(): number {
    return this.maxStackSize;
  }

  public getDeadEndsCount(): number {
    return this.deadEnds.size;
  }
}
