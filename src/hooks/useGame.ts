import { useState, useEffect, useRef, useCallback } from 'react';
import {
  Position,
  GameMode,
  GameStatus,
  SolverSpeed,
  GameStats,
  StackOperationLog,
  MazeDefinition,
} from '../types/game';
import { getPredefinedMaze, generateGardenMaze } from '../algorithms/mazeData';
import { DFSSolver } from '../algorithms/dfs';
import { Stack } from '../algorithms/Stack';
import { gardenAudio } from '../utils/sound';

const SPEED_DELAYS: Record<SolverSpeed, number> = {
  slow: 500,
  normal: 220,
  fast: 70,
};

export function useGame() {
  const [mazeSize, setMazeSize] = useState<number>(8);
  const [maze, setMaze] = useState<MazeDefinition>(() => getPredefinedMaze());
  const [mode, setMode] = useState<GameMode>('manual'); // Default to manual play
  const [status, setStatus] = useState<GameStatus>('idle');
  const [speed, setSpeed] = useState<SolverSpeed>('normal');

  // Position and direction
  const [spiderPos, setSpiderPos] = useState<Position>(maze.start);
  const [spiderDirection, setSpiderDirection] = useState<'up' | 'right' | 'down' | 'left'>('down');
  const [isBacktracking, setIsBacktracking] = useState(false);
  const [wallBumpPos, setWallBumpPos] = useState<Position | null>(null);

  // Stack and Traversal State
  const [stackPath, setStackPath] = useState<Position[]>([maze.start]);
  const [visitedSet, setVisitedSet] = useState<Set<string>>(new Set([`${maze.start.row},${maze.start.col}`]));
  const [deadEndSet, setDeadEndSet] = useState<Set<string>>(new Set());
  const [lastOperation, setLastOperation] = useState<StackOperationLog | null>({
    id: 'init-push',
    type: 'PUSH',
    position: { ...maze.start },
    timestamp: Date.now(),
    message: `Initial cell (${maze.start.row}, ${maze.start.col}) pushed onto stack`,
  });
  const [solutionPath, setSolutionPath] = useState<Position[]>([]);

  // Explicit Stack instance for manual play
  const manualStackRef = useRef<Stack<Position>>(new Stack<Position>(400));

  // Initialize manual stack on mount
  useEffect(() => {
    manualStackRef.current.clear();
    manualStackRef.current.push({ ...maze.start });
  }, [maze]);

  // Solver reference
  const solverRef = useRef<DFSSolver | null>(null);
  const timerRef = useRef<number | null>(null);
  const elapsedTimerRef = useRef<number | null>(null);

  // Statistics
  const [stats, setStats] = useState<GameStats>({
    moves: 0,
    pushCount: 1,
    popCount: 0,
    deadEnds: 0,
    currentStackSize: 1,
    maxStackSize: 1,
    timeElapsed: 0,
  });

  // Keep solver in sync with active maze
  useEffect(() => {
    solverRef.current = new DFSSolver(maze.cells, maze.start, maze.exit);
  }, [maze]);

  // Elapsed Time Ticker when running
  useEffect(() => {
    if (status === 'running') {
      elapsedTimerRef.current = window.setInterval(() => {
        setStats((prev) => ({
          ...prev,
          timeElapsed: prev.timeElapsed + 1,
        }));
      }, 1000);
    } else {
      if (elapsedTimerRef.current) {
        clearInterval(elapsedTimerRef.current);
      }
    }
    return () => {
      if (elapsedTimerRef.current) clearInterval(elapsedTimerRef.current);
    };
  }, [status]);

  /**
   * Reset game to initial state
   */
  const resetGame = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }

    solverRef.current = new DFSSolver(maze.cells, maze.start, maze.exit);
    manualStackRef.current.clear();
    manualStackRef.current.push({ ...maze.start });

    setSpiderPos({ ...maze.start });
    setSpiderDirection('down');
    setIsBacktracking(false);
    setWallBumpPos(null);
    setStackPath([{ ...maze.start }]);
    setVisitedSet(new Set([`${maze.start.row},${maze.start.col}`]));
    setDeadEndSet(new Set());
    setLastOperation({
      id: `reset-push-${Date.now()}`,
      type: 'PUSH',
      position: { ...maze.start },
      timestamp: Date.now(),
      message: `Reset: Spider placed at Entrance (${maze.start.row}, ${maze.start.col})`,
    });
    setSolutionPath([]);
    setStatus('idle');

    setStats({
      moves: 0,
      pushCount: 1,
      popCount: 0,
      deadEnds: 0,
      currentStackSize: 1,
      maxStackSize: 1,
      timeElapsed: 0,
    });
  }, [maze]);

  /**
   * Change Maze Size (6x6, 8x8, 10x10, 12x12)
   */
  const changeMazeSize = useCallback((newSize: number) => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }

    setMazeSize(newSize);
    const newMaze = newSize === 8 ? getPredefinedMaze() : generateGardenMaze(newSize);
    setMaze(newMaze);

    solverRef.current = new DFSSolver(newMaze.cells, newMaze.start, newMaze.exit);
    manualStackRef.current.clear();
    manualStackRef.current.push({ ...newMaze.start });

    setSpiderPos({ ...newMaze.start });
    setSpiderDirection('down');
    setIsBacktracking(false);
    setWallBumpPos(null);
    setStackPath([{ ...newMaze.start }]);
    setVisitedSet(new Set([`${newMaze.start.row},${newMaze.start.col}`]));
    setDeadEndSet(new Set());
    setLastOperation({
      id: `size-push-${Date.now()}`,
      type: 'PUSH',
      position: { ...newMaze.start },
      timestamp: Date.now(),
      message: `New Size: Spider at Entrance (${newMaze.start.row}, ${newMaze.start.col})`,
    });
    setSolutionPath([]);
    setStatus('idle');

    setStats({
      moves: 0,
      pushCount: 1,
      popCount: 0,
      deadEnds: 0,
      currentStackSize: 1,
      maxStackSize: 1,
      timeElapsed: 0,
    });
  }, []);

  /**
   * Regenerate current maze with a new layout
   */
  const regenerateMaze = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }

    const newMaze = generateGardenMaze(mazeSize);
    setMaze(newMaze);

    solverRef.current = new DFSSolver(newMaze.cells, newMaze.start, newMaze.exit);
    manualStackRef.current.clear();
    manualStackRef.current.push({ ...newMaze.start });

    setSpiderPos({ ...newMaze.start });
    setSpiderDirection('down');
    setIsBacktracking(false);
    setWallBumpPos(null);
    setStackPath([{ ...newMaze.start }]);
    setVisitedSet(new Set([`${newMaze.start.row},${newMaze.start.col}`]));
    setDeadEndSet(new Set());
    setLastOperation({
      id: `regen-push-${Date.now()}`,
      type: 'PUSH',
      position: { ...newMaze.start },
      timestamp: Date.now(),
      message: `New Maze: Spider at Entrance (${newMaze.start.row}, ${newMaze.start.col})`,
    });
    setSolutionPath([]);
    setStatus('idle');

    setStats({
      moves: 0,
      pushCount: 1,
      popCount: 0,
      deadEnds: 0,
      currentStackSize: 1,
      maxStackSize: 1,
      timeElapsed: 0,
    });
  }, [mazeSize]);

  /**
   * Manual Player Movement (Keyboard & On-Screen D-Pad)
   */
  const moveSpiderManual = useCallback(
    (dir: 'up' | 'right' | 'down' | 'left') => {
      if (status === 'solved') return;

      // Pause auto solver if running
      if (status === 'running') {
        if (timerRef.current) clearInterval(timerRef.current);
        timerRef.current = null;
        setStatus('paused');
      }

      setMode('manual');
      setSpiderDirection(dir);

      const cell = maze.cells[spiderPos.row][spiderPos.col];
      const dirMap = {
        up: { dr: -1, dc: 0, wall: 'top' as const },
        right: { dr: 0, dc: 1, wall: 'right' as const },
        down: { dr: 1, dc: 0, wall: 'bottom' as const },
        left: { dr: 0, dc: -1, wall: 'left' as const },
      };

      const { dr, dc, wall } = dirMap[dir];

      // Check for Dark Tall Grass wall collision!
      if (cell.walls[wall]) {
        gardenAudio.playWallBump();
        setWallBumpPos({ ...spiderPos });
        setTimeout(() => setWallBumpPos(null), 200);
        return;
      }

      const nr = spiderPos.row + dr;
      const nc = spiderPos.col + dc;

      // Bounds check
      if (nr < 0 || nr >= maze.rows || nc < 0 || nc >= maze.cols) {
        gardenAudio.playWallBump();
        return;
      }

      const targetPos: Position = { row: nr, col: nc };
      const mStack = manualStackRef.current;

      // Check if moving backwards onto the previous stack element (Backtrack POP!)
      const currentItems = mStack.toArray();
      const prevElement = currentItems.length >= 2 ? currentItems[currentItems.length - 2] : null;

      let opType: 'PUSH' | 'POP' = 'PUSH';

      if (prevElement && prevElement.row === nr && prevElement.col === nc) {
        // Player is backtracking to previous cell! POP top element
        const popped = mStack.pop();
        opType = 'POP';
        gardenAudio.playPop();
        setIsBacktracking(true);
        setTimeout(() => setIsBacktracking(false), 250);

        setLastOperation({
          id: `manual-pop-${Date.now()}`,
          type: 'POP',
          position: popped ? { ...popped } : targetPos,
          timestamp: Date.now(),
          message: `Manual Backtrack: POP (${popped?.row}, ${popped?.col})`,
        });
      } else {
        // Player advances forward: PUSH onto stack!
        mStack.push(targetPos);
        opType = 'PUSH';
        gardenAudio.playPush();
        setIsBacktracking(false);

        setLastOperation({
          id: `manual-push-${Date.now()}`,
          type: 'PUSH',
          position: targetPos,
          timestamp: Date.now(),
          message: `Manual Move: PUSH (${targetPos.row}, ${targetPos.col})`,
        });
      }

      // Update positions and visited set
      setSpiderPos(targetPos);
      const updatedSnapshot = mStack.toArray();
      setStackPath(updatedSnapshot);

      setVisitedSet((prev) => {
        const next = new Set(prev);
        next.add(`${nr},${nc}`);
        return next;
      });

      // Update stats
      setStats((prev) => {
        const newPush = opType === 'PUSH' ? prev.pushCount + 1 : prev.pushCount;
        const newPop = opType === 'POP' ? prev.popCount + 1 : prev.popCount;
        return {
          ...prev,
          moves: prev.moves + 1,
          pushCount: newPush,
          popCount: newPop,
          currentStackSize: updatedSnapshot.length,
          maxStackSize: Math.max(prev.maxStackSize, updatedSnapshot.length),
        };
      });

      // Check if exit reached
      if (nr === maze.exit.row && nc === maze.exit.col) {
        setStatus('solved');
        setSolutionPath(updatedSnapshot);
        gardenAudio.playVictory();
      }
    },
    [maze, spiderPos, status]
  );

  /**
   * Keyboard listener for WASD and Arrow keys
   */
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      if (['arrowup', 'w'].includes(key)) {
        e.preventDefault();
        moveSpiderManual('up');
      } else if (['arrowright', 'd'].includes(key)) {
        e.preventDefault();
        moveSpiderManual('right');
      } else if (['arrowdown', 's'].includes(key)) {
        e.preventDefault();
        moveSpiderManual('down');
      } else if (['arrowleft', 'a'].includes(key)) {
        e.preventDefault();
        moveSpiderManual('left');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [moveSpiderManual]);

  /**
   * Single step in Automatic DFS mode
   */
  const stepForward = useCallback((): boolean => {
    if (!solverRef.current) return false;

    setMode('auto');
    const result = solverRef.current.step();

    setSpiderPos((prev) => {
      const dr = result.spiderPos.row - prev.row;
      const dc = result.spiderPos.col - prev.col;
      if (dr === -1) setSpiderDirection('up');
      else if (dr === 1) setSpiderDirection('down');
      else if (dc === 1) setSpiderDirection('right');
      else if (dc === -1) setSpiderDirection('left');
      return result.spiderPos;
    });

    setIsBacktracking(result.isDeadEnd);
    setStackPath(result.stackSnapshot);
    setVisitedSet(result.visitedSet);
    setDeadEndSet(result.deadEndSet);
    setLastOperation(result.lastOp);

    // Audio feedback (sound effects)
    if (result.lastOp?.type === 'PUSH') {
      gardenAudio.playPush();
    } else if (result.lastOp?.type === 'POP') {
      gardenAudio.playPop();
    }

    // Update stats
    setStats((prev) => {
      const newPush = result.lastOp?.type === 'PUSH' ? prev.pushCount + 1 : prev.pushCount;
      const newPop = result.lastOp?.type === 'POP' ? prev.popCount + 1 : prev.popCount;
      const newDeadEnds = result.deadEndSet.size;
      const curSize = result.stackSnapshot.length;
      const maxStack = Math.max(prev.maxStackSize, curSize);

      return {
        ...prev,
        moves: prev.moves + 1,
        pushCount: newPush,
        popCount: newPop,
        deadEnds: newDeadEnds,
        currentStackSize: curSize,
        maxStackSize: maxStack,
      };
    });

    // Check if exit reached
    if (result.isFinished) {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }

      if (
        result.spiderPos.row === maze.exit.row &&
        result.spiderPos.col === maze.exit.col
      ) {
        setStatus('solved');
        setSolutionPath(result.stackSnapshot);
        gardenAudio.playVictory();
      } else {
        setStatus('stuck');
      }
      return false;
    }

    return true;
  }, [maze.exit]);

  /**
   * Start auto solve
   */
  const startAutoSolve = useCallback(() => {
    if (status === 'solved') return;

    setMode('auto');
    setStatus('running');

    if (timerRef.current) clearInterval(timerRef.current);

    timerRef.current = window.setInterval(() => {
      const canContinue = stepForward();
      if (!canContinue && timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }, SPEED_DELAYS[speed]);
  }, [status, speed, stepForward]);

  /**
   * Pause auto solve
   */
  const pauseAutoSolve = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setStatus('paused');
  }, []);

  /**
   * Change Speed
   */
  const changeSpeed = useCallback(
    (newSpeed: SolverSpeed) => {
      setSpeed(newSpeed);
      if (status === 'running') {
        if (timerRef.current) clearInterval(timerRef.current);
        timerRef.current = window.setInterval(() => {
          const canContinue = stepForward();
          if (!canContinue && timerRef.current) {
            clearInterval(timerRef.current);
            timerRef.current = null;
          }
        }, SPEED_DELAYS[newSpeed]);
      }
    },
    [status, stepForward]
  );

  return {
    maze,
    mazeSize,
    changeMazeSize,
    regenerateMaze,
    mode,
    setMode,
    status,
    speed,
    changeSpeed,
    spiderPos,
    spiderDirection,
    isBacktracking,
    wallBumpPos,
    stackPath,
    visitedSet,
    deadEndSet,
    lastOperation,
    stats,
    solutionPath,
    startAutoSolve,
    pauseAutoSolve,
    resetGame,
    stepForward,
    moveSpiderManual,
  };
}
