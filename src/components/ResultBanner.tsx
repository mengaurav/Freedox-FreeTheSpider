import React from 'react';
import { GameStats, Position } from '../types/game';

interface ResultBannerProps {
  isSolved: boolean;
  stats: GameStats;
  solutionPath: Position[];
  onReset: () => void;
}

export const ResultBanner: React.FC<ResultBannerProps> = ({
  isSolved,
  stats,
  solutionPath,
  onReset,
}) => {
  if (!isSolved) return null;

  return (
    <div className="w-full bg-gradient-to-r from-sky-50 via-emerald-50 to-amber-50 border-3 border-emerald-400 rounded-3xl p-5 shadow-lg text-slate-800 animate-fadeIn">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3.5 border-b border-emerald-200">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-3xl">🎉</span>
            <h3 className="text-2xl font-black text-emerald-950 font-sans">
              Congratulations! The Spider is Free!
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-emerald-800 font-medium mt-1">
            The garden maze was solved using <strong>Stack Backtracking</strong> and <strong>Depth First Search</strong>!
          </p>
        </div>

        <button
          onClick={onReset}
          className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl text-sm font-black transition-all shadow-md active:scale-95 border-b-4 border-emerald-800"
        >
          🌻 Play Next Maze
        </button>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-3.5 text-center font-mono">
        <div className="bg-white p-3 rounded-2xl border border-emerald-200 shadow-xs">
          <span className="text-xs text-slate-500 block font-sans font-medium">Total Moves</span>
          <span className="text-2xl font-black text-slate-800">{stats.moves}</span>
        </div>
        <div className="bg-white p-3 rounded-2xl border border-emerald-200 shadow-xs">
          <span className="text-xs text-emerald-700 block font-sans font-medium">🌱 PUSH Operations</span>
          <span className="text-2xl font-black text-emerald-700">{stats.pushCount}</span>
        </div>
        <div className="bg-white p-3 rounded-2xl border border-rose-200 shadow-xs">
          <span className="text-xs text-rose-700 block font-sans font-medium">🍂 POP Operations</span>
          <span className="text-2xl font-black text-rose-700">{stats.popCount}</span>
        </div>
        <div className="bg-white p-3 rounded-2xl border border-amber-200 shadow-xs">
          <span className="text-xs text-amber-700 block font-sans font-medium">⚠️ Dead Ends</span>
          <span className="text-2xl font-black text-amber-700">{stats.deadEnds}</span>
        </div>
      </div>

      {/* Final Path */}
      <div className="mt-2 text-xs font-mono bg-white/90 p-3 rounded-2xl border border-sky-300 shadow-xs">
        <strong className="text-sky-900 font-sans block mb-1.5 font-bold">
          🟦 Final Garden Path from Entrance A to Pavilion B ({solutionPath.length} steps):
        </strong>
        <div className="text-slate-700 break-words leading-relaxed font-semibold">
          {solutionPath.map((p, idx) => (
            <span key={idx}>
              ({p.row}, {p.col})
              {idx < solutionPath.length - 1 ? ' ➔ ' : ''}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
