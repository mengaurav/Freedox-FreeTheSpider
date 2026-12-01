import React, { useRef } from 'react';
import { MazeCell, Position } from '../types/game';
import { Spider } from './Spider';

interface MazeGridProps {
  grid: MazeCell[][];
  spiderPos: Position;
  visitedSet: Set<string>;
  deadEndSet: Set<string>;
  stackPath: Position[];
  solutionPath: Position[];
  startPos: Position;
  exitPos: Position;
  isSolved: boolean;
  onMoveManual?: (dir: 'up' | 'right' | 'down' | 'left') => void;
}

export const MazeGrid: React.FC<MazeGridProps> = ({
  grid,
  spiderPos,
  visitedSet,
  deadEndSet,
  solutionPath,
  startPos,
  exitPos,
  isSolved,
  onMoveManual,
}) => {
  const rows = grid.length;
  const cols = grid[0]?.length || 8;

  // Touch swipe coordinates for mobile play
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    if (!onMoveManual || e.touches.length === 0) return;
    const touch = e.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!onMoveManual || !touchStartRef.current || e.changedTouches.length === 0) return;
    const touch = e.changedTouches[0];
    const dx = touch.clientX - touchStartRef.current.x;
    const dy = touch.clientY - touchStartRef.current.y;
    const threshold = 22; // Minimum swipe distance in px

    if (Math.abs(dx) > Math.abs(dy)) {
      if (Math.abs(dx) > threshold) {
        if (dx > 0) onMoveManual('right');
        else onMoveManual('left');
      }
    } else {
      if (Math.abs(dy) > threshold) {
        if (dy > 0) onMoveManual('down');
        else onMoveManual('up');
      }
    }

    touchStartRef.current = null;
  };

  // Blue final path coordinates
  const bluePathSet = React.useMemo(() => {
    const set = new Set<string>();
    if (isSolved && solutionPath.length > 0) {
      solutionPath.forEach((p) => set.add(`${p.row},${p.col}`));
    }
    return set;
  }, [isSolved, solutionPath]);

  // Adjust spider size according to maze grid density
  const spiderSize = rows <= 6 ? 40 : rows <= 8 ? 32 : rows <= 10 ? 25 : 20;

  return (
    <div className="w-full flex flex-col items-center wood-pavilion-card border-3 border-[#1e3a1e] rounded-3xl p-3 sm:p-5 shadow-2xl">
      {/* Legend Header */}
      <div className="w-full flex items-center justify-between text-xs text-slate-800 mb-2.5 px-1 flex-wrap gap-2 pb-2 border-b-2 border-emerald-200">
        <div className="flex items-center gap-2.5 sm:gap-3 flex-wrap font-bold text-[11px] sm:text-xs">
          <span className="flex items-center gap-1.5 bg-orange-100/90 px-2 py-0.5 rounded-lg border border-orange-300">
            <span className="w-3 h-3 rounded-full bg-orange-500 border border-orange-700 inline-block shadow-xs" />
            <span className="text-orange-950">Spider</span>
          </span>
          <span className="flex items-center gap-1.5 bg-emerald-100/90 px-2 py-0.5 rounded-lg border border-emerald-300">
            <span className="w-3 h-3 rounded bg-emerald-400 border border-emerald-600 inline-block" />
            <span className="text-emerald-950">Visited</span>
          </span>
          <span className="flex items-center gap-1.5 bg-rose-100/90 px-2 py-0.5 rounded-lg border border-rose-300">
            <span className="w-3 h-3 rounded bg-rose-400 border border-rose-600 inline-block" />
            <span className="text-rose-950">Dead End</span>
          </span>
          <span className="flex items-center gap-1.5 bg-sky-100/90 px-2 py-0.5 rounded-lg border border-sky-300">
            <span className="w-3 h-3 rounded bg-sky-500 border border-sky-700 inline-block" />
            <span className="text-sky-950">Solution</span>
          </span>
        </div>

        <div className="flex items-center gap-1.5 text-xs font-mono font-black text-emerald-950 bg-emerald-200/90 px-2.5 py-0.5 rounded-full border border-emerald-400 shadow-xs">
          <span>🌿 {rows}×{cols}</span>
        </div>
      </div>

      {/* Realistic 3D Hedge Frame (Mobile Responsive: w-full max-w-[min(92vw,480px)] aspect-square) */}
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="touch-swipe-area w-full max-w-[min(92vw,480px)] aspect-square relative p-2 sm:p-2.5 bg-[#051a14] rounded-2xl shadow-2xl border-4 border-[#081c15] flex flex-col justify-center items-center cursor-grab active:cursor-grabbing"
        title="Swipe on mobile or use WASD/Arrows to move spider!"
      >
        {/* Realistic Corner Garden Shrub Posts */}
        <div className="absolute -top-2.5 -left-2.5 w-6 h-6 rounded-full bg-[#1b4332] border-2 border-[#051a14] shadow-md flex items-center justify-center text-xs z-30 select-none">
          🌻
        </div>
        <div className="absolute -top-2.5 -right-2.5 w-6 h-6 rounded-full bg-[#1b4332] border-2 border-[#051a14] shadow-md flex items-center justify-center text-xs z-30 select-none">
          🌻
        </div>
        <div className="absolute -bottom-2.5 -left-2.5 w-6 h-6 rounded-full bg-[#1b4332] border-2 border-[#051a14] shadow-md flex items-center justify-center text-xs z-30 select-none">
          🌻
        </div>
        <div className="absolute -bottom-2.5 -right-2.5 w-6 h-6 rounded-full bg-[#1b4332] border-2 border-[#051a14] shadow-md flex items-center justify-center text-xs z-30 select-none">
          🌻
        </div>

        {/* Maze Grid (Takes full width and height of the hedge frame!) */}
        <div
          className="w-full h-full grid select-none rounded-xl overflow-hidden shadow-inner realistic-garden-path"
          style={{
            gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))`,
            gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
          }}
        >
          {grid.map((rowCells, r) =>
            rowCells.map((cell, c) => {
              const key = `${r},${c}`;
              const isStart = r === startPos.row && c === startPos.col;
              const isExit = r === exitPos.row && c === exitPos.col;
              const isCurrentSpider = r === spiderPos.row && c === spiderPos.col;
              const isDeadEnd = deadEndSet.has(key);
              const isVisited = visitedSet.has(key);
              const isFinalPath = bluePathSet.has(key);

              // Realistic 3D Tall Grass / Boxwood Hedge Wall borders
              const wallTop = cell.walls.top ? 'wall-tall-grass-top' : 'path-open-top';
              const wallRight = cell.walls.right ? 'wall-tall-grass-right' : 'path-open-right';
              const wallBottom = cell.walls.bottom ? 'wall-tall-grass-bottom' : 'path-open-bottom';
              const wallLeft = cell.walls.left ? 'wall-tall-grass-left' : 'path-open-left';
              const wallClasses = `${wallTop} ${wallRight} ${wallBottom} ${wallLeft}`;

              // Path state overlays
              let pathStyleClass = 'realistic-garden-path';
              if (isFinalPath) {
                pathStyleClass = 'bg-[#7dd3fc] border-2 border-sky-600 shadow-inner';
              } else if (isCurrentSpider) {
                pathStyleClass = 'bg-[#fed7aa] shadow-inner';
              } else if (isDeadEnd) {
                pathStyleClass = 'bg-[#fecaca] shadow-inner';
              } else if (isVisited) {
                pathStyleClass = 'bg-[#86efac] shadow-inner';
              }

              return (
                <div
                  key={key}
                  className={`relative flex items-center justify-center transition-colors duration-150 ${wallClasses} ${pathStyleClass}`}
                >
                  {/* Final Path Blue Stepping Stone */}
                  {isFinalPath && (
                    <div className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-md bg-blue-600 border-2 border-blue-900 shadow-md z-10 flex items-center justify-center text-[9px] text-white font-black">
                      ●
                    </div>
                  )}

                  {/* Dead End Warning Marker */}
                  {isDeadEnd && !isCurrentSpider && !isFinalPath && (
                    <span className="text-red-700 font-mono text-xs sm:text-sm font-black select-none drop-shadow-xs">
                      ✕
                    </span>
                  )}

                  {/* Start Gate A (Oak sign) */}
                  {isStart && (
                    <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
                      <span className="inline-flex items-center justify-center text-[11px] sm:text-xs font-mono font-black text-amber-950 bg-amber-300 px-1.5 py-0.5 rounded border-2 border-amber-800 shadow-md">
                        A
                      </span>
                    </div>
                  )}

                  {/* Exit Pavilion B (Golden gate) */}
                  {isExit && (
                    <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
                      <span className="inline-flex items-center justify-center text-[11px] sm:text-xs font-mono font-black text-blue-950 bg-sky-300 px-1.5 py-0.5 rounded border-2 border-blue-800 shadow-md">
                        B
                      </span>
                    </div>
                  )}

                  {/* Realistic Spider at Current Position */}
                  {isCurrentSpider && (
                    <div className="absolute z-20 flex items-center justify-center">
                      <Spider size={spiderSize} />
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Garden Mobile Swipe Tip & Coordinates */}
      <div className="w-full mt-2.5 flex items-center justify-between text-xs text-slate-800 px-1 font-mono font-bold">
        <span className="flex items-center gap-1.5 bg-amber-100/90 px-2.5 py-1 rounded-lg border border-amber-300 shadow-xs">
          <span className="w-2.5 h-2.5 rounded-full bg-orange-600 inline-block" />
          <span>Spider: <strong>({spiderPos.row}, {spiderPos.col})</strong></span>
        </span>
        <span className="text-emerald-950 font-sans font-bold text-[11px] sm:text-xs bg-emerald-100/90 px-2.5 py-1 rounded-lg border border-emerald-300">
          📱 Swipe or D-Pad to move
        </span>
      </div>
    </div>
  );
};
