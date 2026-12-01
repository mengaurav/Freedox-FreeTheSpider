import React from 'react';
import { GameMode, GameStatus, SolverSpeed } from '../types/game';

interface GameControlsProps {
  mode: GameMode;
  status: GameStatus;
  speed: SolverSpeed;
  mazeSize: number;
  onModeChange: (mode: GameMode) => void;
  onMoveManual: (dir: 'up' | 'right' | 'down' | 'left') => void;
  onStart: () => void;
  onPause: () => void;
  onReset: () => void;
  onNextStep: () => void;
  onSpeedChange: (speed: SolverSpeed) => void;
  onSizeChange: (size: number) => void;
  onRegenerate: () => void;
}

export const GameControls: React.FC<GameControlsProps> = ({
  mode,
  status,
  speed,
  mazeSize,
  onModeChange,
  onMoveManual,
  onStart,
  onPause,
  onReset,
  onNextStep,
  onSpeedChange,
  onSizeChange,
  onRegenerate,
}) => {
  const isRunning = status === 'running';
  const isSolved = status === 'solved';

  return (
    <div className="wood-pavilion-card border-3 border-emerald-300 rounded-3xl p-3.5 sm:p-5 shadow-xl space-y-3 sm:space-y-4">
      {/* Play Mode Tabs */}
      <div className="flex items-center justify-between pb-2 border-b border-emerald-200">
        <div className="flex items-center gap-1.5 p-1 bg-emerald-100/90 rounded-2xl border border-emerald-300">
          <button
            onClick={() => onModeChange('manual')}
            className={`px-3 py-1.5 rounded-xl text-xs sm:text-sm font-black transition-all ${
              mode === 'manual'
                ? 'bg-emerald-700 text-white shadow-sm'
                : 'text-emerald-950 hover:text-black'
            }`}
          >
            🎮 Manual Play
          </button>
          <button
            onClick={() => onModeChange('auto')}
            className={`px-3 py-1.5 rounded-xl text-xs sm:text-sm font-black transition-all ${
              mode === 'auto'
                ? 'bg-amber-600 text-white shadow-sm'
                : 'text-emerald-950 hover:text-black'
            }`}
          >
            🤖 Auto DFS
          </button>
        </div>

        <span className="text-xs font-mono font-black text-emerald-900 bg-emerald-100 px-2 py-0.5 rounded-lg border border-emerald-300">
          {mode === 'manual' ? 'Swipe / D-Pad' : 'Auto Traversal'}
        </span>
      </div>

      {/* Manual D-Pad Controls (Mobile Friendly with large thumb-friendly touch targets) */}
      {mode === 'manual' ? (
        <div className="bg-amber-50/80 border-2 border-amber-300 p-3 sm:p-4 rounded-2xl flex flex-col items-center gap-2">
          <div className="flex items-center justify-between w-full text-xs font-bold text-amber-950">
            <span className="flex items-center gap-1">
              <span>📱</span> Mobile D-Pad
            </span>
            <span className="text-[11px] font-mono text-amber-900">
              Tap buttons or swipe on maze!
            </span>
          </div>

          {/* Thumb-friendly D-Pad Buttons (Min 48px size for mobile accessibility) */}
          <div className="flex flex-col items-center gap-1.5 my-1">
            <button
              onClick={() => onMoveManual('up')}
              className="w-16 h-12 rounded-2xl bg-emerald-700 hover:bg-emerald-600 active:bg-emerald-800 text-white font-black text-sm sm:text-base flex items-center justify-center shadow-lg active:scale-90 border-b-4 border-emerald-950 transition-transform select-none"
              title="Move Up (W or ArrowUp)"
            >
              ▲ W
            </button>
            <div className="flex items-center gap-3">
              <button
                onClick={() => onMoveManual('left')}
                className="w-16 h-12 rounded-2xl bg-emerald-700 hover:bg-emerald-600 active:bg-emerald-800 text-white font-black text-sm sm:text-base flex items-center justify-center shadow-lg active:scale-90 border-b-4 border-emerald-950 transition-transform select-none"
                title="Move Left (A or ArrowLeft)"
              >
                ◀ A
              </button>
              <button
                onClick={() => onMoveManual('down')}
                className="w-16 h-12 rounded-2xl bg-emerald-700 hover:bg-emerald-600 active:bg-emerald-800 text-white font-black text-sm sm:text-base flex items-center justify-center shadow-lg active:scale-90 border-b-4 border-emerald-950 transition-transform select-none"
                title="Move Down (S or ArrowDown)"
              >
                ▼ S
              </button>
              <button
                onClick={() => onMoveManual('right')}
                className="w-16 h-12 rounded-2xl bg-emerald-700 hover:bg-emerald-600 active:bg-emerald-800 text-white font-black text-sm sm:text-base flex items-center justify-center shadow-lg active:scale-90 border-b-4 border-emerald-950 transition-transform select-none"
                title="Move Right (D or ArrowRight)"
              >
                ▶ D
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* Auto Solver Control Buttons */
        <div className="grid grid-cols-3 gap-2">
          {/* Start Button */}
          <button
            onClick={onStart}
            disabled={isRunning || isSolved}
            className={`py-3 px-3 rounded-2xl text-sm font-black transition-all shadow-md active:scale-95 ${
              isRunning || isSolved
                ? 'bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed'
                : 'bg-emerald-600 hover:bg-emerald-700 text-white border-b-4 border-emerald-900 shadow-emerald-700/30'
            }`}
          >
            ▶ Start
          </button>

          {/* Pause Button */}
          <button
            onClick={onPause}
            disabled={!isRunning}
            className={`py-3 px-3 rounded-2xl text-sm font-black transition-all shadow-md active:scale-95 ${
              !isRunning
                ? 'bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed'
                : 'bg-amber-500 hover:bg-amber-600 text-white border-b-4 border-amber-800 shadow-amber-600/30'
            }`}
          >
            ⏸ Pause
          </button>

          {/* Next Step Button */}
          <button
            onClick={onNextStep}
            disabled={isRunning || isSolved}
            className={`py-3 px-3 rounded-2xl text-sm font-black transition-all shadow-md active:scale-95 ${
              isRunning || isSolved
                ? 'bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed'
                : 'bg-sky-600 hover:bg-sky-700 text-white border-b-4 border-sky-900 shadow-sky-700/30'
            }`}
          >
            ⏭ Step
          </button>
        </div>
      )}

      {/* Maze Size Selector & Layout Generator */}
      <div className="bg-emerald-50/80 p-3 rounded-2xl border border-emerald-200 flex flex-col gap-2">
        <div className="flex items-center justify-between text-xs">
          <span className="font-bold text-emerald-950 flex items-center gap-1">
            <span>📐</span> Maze Size:
          </span>
          <button
            onClick={onRegenerate}
            disabled={isRunning}
            className={`text-[11px] font-bold px-2.5 py-1 rounded-full border transition-all ${
              isRunning
                ? 'opacity-50 cursor-not-allowed bg-slate-100 text-slate-400'
                : 'bg-white hover:bg-emerald-100 text-emerald-900 border-emerald-400 shadow-xs active:scale-95'
            }`}
            title="Generate a new random maze layout"
          >
            ↻ New Layout
          </button>
        </div>

        {/* Size Buttons */}
        <div className="grid grid-cols-4 gap-1.5">
          {[
            { size: 6, label: '6 × 6' },
            { size: 8, label: '8 × 8' },
            { size: 10, label: '10 × 10' },
            { size: 12, label: '12 × 12' },
          ].map(({ size, label }) => (
            <button
              key={size}
              onClick={() => onSizeChange(size)}
              disabled={isRunning}
              className={`py-2 text-xs font-mono font-black rounded-xl transition-all border ${
                mazeSize === size
                  ? 'bg-emerald-700 text-white border-emerald-950 shadow-md scale-105'
                  : isRunning
                  ? 'opacity-50 cursor-not-allowed bg-white text-slate-400 border-slate-200'
                  : 'bg-white hover:bg-emerald-100 text-emerald-950 border-emerald-200 active:scale-95'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Reset & Crawl Speed Bar */}
      <div className="flex items-center justify-between pt-2 border-t border-emerald-200 text-xs">
        <button
          onClick={onReset}
          className="py-2 px-4 rounded-xl text-xs font-black bg-slate-200 hover:bg-slate-300 text-slate-800 border-b-2 border-slate-400 transition-all shadow-xs active:scale-95"
        >
          ↺ Reset Maze
        </button>

        <div className="flex items-center gap-1 bg-emerald-100/80 p-1 rounded-xl border border-emerald-300">
          <span className="text-[11px] text-slate-600 font-semibold px-1">Speed:</span>
          {(['slow', 'normal', 'fast'] as SolverSpeed[]).map((s) => (
            <button
              key={s}
              onClick={() => onSpeedChange(s)}
              className={`px-2.5 py-1 rounded-lg text-xs capitalize font-black transition-all ${
                speed === s
                  ? 'bg-emerald-700 text-white shadow-xs'
                  : 'text-slate-700 hover:text-emerald-950'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
