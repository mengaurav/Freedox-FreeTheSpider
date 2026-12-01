import React from 'react';
import { GameStatus } from '../types/game';

interface HeaderProps {
  status: GameStatus;
  onReset: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  status,
  onReset,
}) => {
  return (
    <header className="w-full bg-[#1b4332] text-white py-3.5 px-4 sm:px-6 shadow-2xl rounded-3xl border-4 border-[#081c15] relative overflow-hidden">
      {/* Wooden Arch Top Trim */}
      <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-amber-600 via-yellow-500 to-amber-600" />

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 relative z-10">
        {/* Title & Garden Signboard */}
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-slate-900 flex items-center justify-center text-2xl shadow-lg border-2 border-amber-300 select-none">
            🕷️
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-black tracking-wide text-amber-100 flex items-center gap-1.5 drop-shadow-sm font-sans">
                Freedox – Free the Spider
              </h1>
              <span className="text-[11px] font-mono bg-[#081c15] text-emerald-300 px-2.5 py-0.5 rounded-full font-black border border-emerald-500">
                🌾 Garden Maze
              </span>
            </div>
            <p className="text-xs text-emerald-200/90 mt-0.5 font-medium">
              Play manually with <strong>WASD / Arrow Keys</strong> or watch <strong>DFS Auto Solve (LIFO)</strong>
            </p>
          </div>
        </div>

        {/* Action Controls: Status & Reset */}
        <div className="flex items-center gap-2.5 flex-wrap">
          {/* Status Indicator */}
          <div className="flex items-center gap-1.5 text-xs font-mono bg-[#081c15] px-3.5 py-1.5 rounded-full border border-emerald-700 text-emerald-200">
            <span
              className={`w-2.5 h-2.5 rounded-full ${
                status === 'solved'
                  ? 'bg-yellow-400 animate-ping'
                  : status === 'running'
                  ? 'bg-emerald-400 animate-pulse'
                  : status === 'paused'
                  ? 'bg-amber-400'
                  : 'bg-emerald-400'
              }`}
            />
            <span className="capitalize font-black text-amber-200">
              {status === 'solved' ? 'Escaped!' : status === 'running' ? 'Auto Solving...' : 'Ready to Play'}
            </span>
          </div>

          {/* Reset Button */}
          <button
            onClick={onReset}
            className="px-4 py-1.5 bg-emerald-700 hover:bg-emerald-600 text-white border-2 border-emerald-500 rounded-full text-xs font-black transition-all active:scale-95 shadow-md"
          >
            ↺ Reset
          </button>
        </div>
      </div>
    </header>
  );
};
