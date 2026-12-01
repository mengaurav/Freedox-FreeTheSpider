export interface Position {
  row: number;
  col: number;
}

export type WallKey = 'top' | 'right' | 'bottom' | 'left';

export interface MazeCell {
  row: number;
  col: number;
  walls: {
    top: boolean;
    right: boolean;
    bottom: boolean;
    left: boolean;
  };
  isStart?: boolean;
  isExit?: boolean;
}

export type CellStatus = 
  | 'unvisited'
  | 'visited'
  | 'current'
  | 'backtracked' // dead end popped
  | 'solution';

export type GameMode = 'auto' | 'manual';

export type GameStatus = 'idle' | 'running' | 'paused' | 'solved' | 'stuck';

export type SolverSpeed = 'slow' | 'normal' | 'fast';

export interface StackOperationLog {
  id: string;
  type: 'PUSH' | 'POP';
  position: Position;
  timestamp: number;
  message: string;
}

export interface GameStats {
  moves: number;
  pushCount: number;
  popCount: number;
  deadEnds: number;
  currentStackSize: number;
  maxStackSize: number;
  timeElapsed: number; // in seconds
}

export interface MazeDefinition {
  id: string;
  name: string;
  rows: number;
  cols: number;
  start: Position;
  exit: Position;
  cells: MazeCell[][];
  description?: string;
}
