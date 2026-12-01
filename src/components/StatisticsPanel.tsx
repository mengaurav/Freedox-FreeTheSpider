import React from 'react';
import { GameStats } from '../types/game';

interface StatisticsPanelProps {
  stats: GameStats;
}

export const StatisticsPanel: React.FC<StatisticsPanelProps> = ({ stats }) => {
  return (
    <div className="bg-white/95 border-2 border-emerald-300 rounded-3xl p-4 sm:p-5 shadow-md">
      <div className="flex items-center justify-between mb-3">
        <h4 className="text-xs font-black text-emerald-950 uppercase tracking-wider flex items-center gap-1.5">
          <span>📊</span> Real-Time Traversal Statistics
        </h4>
        <span className="text-[11px] font-mono text-emerald-700 bg-emerald-100/60 px-2 py-0.5 rounded-full border border-emerald-200">
          LIFO Algorithm Trace
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono">
        {/* Total Moves */}
        <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl shadow-xs">
          <div className="flex items-center justify-between text-[11px] text-slate-500 font-sans font-semibold mb-1">
            <span>TOTAL MOVES</span>
            <span>🐾</span>
          </div>
          <span className="text-2xl font-black text-slate-800">
            {stats.moves}
          </span>
        </div>

        {/* PUSH Operations */}
        <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-2xl shadow-xs">
          <div className="flex items-center justify-between text-[11px] text-emerald-700 font-sans font-semibold mb-1">
            <span>PUSH OPS</span>
            <span>🌱</span>
          </div>
          <span className="text-2xl font-black text-emerald-800">
            {stats.pushCount}
          </span>
        </div>

        {/* POP Operations */}
        <div className="p-3 bg-rose-50 border border-rose-200 rounded-2xl shadow-xs">
          <div className="flex items-center justify-between text-[11px] text-rose-700 font-sans font-semibold mb-1">
            <span>POP OPS</span>
            <span>🍂</span>
          </div>
          <span className="text-2xl font-black text-rose-800">
            {stats.popCount}
          </span>
        </div>

        {/* Dead Ends */}
        <div className="p-3 bg-amber-50 border border-amber-200 rounded-2xl shadow-xs">
          <div className="flex items-center justify-between text-[11px] text-amber-700 font-sans font-semibold mb-1">
            <span>DEAD ENDS</span>
            <span>🛑</span>
          </div>
          <span className="text-2xl font-black text-amber-800">
            {stats.deadEnds}
          </span>
        </div>
      </div>
    </div>
  );
};
