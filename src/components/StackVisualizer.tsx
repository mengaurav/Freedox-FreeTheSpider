import React, { useEffect, useRef } from 'react';
import { Position, StackOperationLog } from '../types/game';

interface StackVisualizerProps {
  stackItems: Position[]; // from bottom (0) to top (n - 1)
  lastOperation: StackOperationLog | null;
}

export const StackVisualizer: React.FC<StackVisualizerProps> = ({
  stackItems,
  lastOperation,
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  // Stack is displayed with TOP at the top
  const reversedItems = React.useMemo(() => {
    return [...stackItems].reverse().map((pos, idx) => ({
      pos,
      index: stackItems.length - 1 - idx,
      isTop: idx === 0,
    }));
  }, [stackItems]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [stackItems.length]);

  return (
    <div className="flex flex-col bg-white/95 border-2 border-emerald-300 rounded-3xl p-4 shadow-md h-full">
      {/* Title */}
      <div className="flex items-center justify-between pb-2.5 border-b border-emerald-100">
        <div>
          <h3 className="text-base font-bold text-emerald-950 flex items-center gap-1.5">
            <span>🪜</span> Garden Stack (LIFO)
          </h3>
          <p className="text-xs text-slate-500">
            Path coordinates memory & backtrack trail
          </p>
        </div>
        <div className="text-right">
          <span className="inline-block px-3 py-1 bg-emerald-100 border border-emerald-300 rounded-full font-mono text-xs font-bold text-emerald-900 shadow-xs">
            Depth: {stackItems.length}
          </span>
        </div>
      </div>

      {/* Operation Notice */}
      <div className="my-2.5">
        {lastOperation ? (
          <div
            className={`p-2 rounded-xl border text-xs font-mono font-bold flex items-center justify-between shadow-xs ${
              lastOperation.type === 'PUSH'
                ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                : 'bg-rose-50 border-rose-300 text-rose-800'
            }`}
          >
            <span className="flex items-center gap-1.5">
              <span>{lastOperation.type === 'PUSH' ? '🌱' : '🍂'}</span>
              <span>{lastOperation.type}: ({lastOperation.position.row}, {lastOperation.position.col})</span>
            </span>
            <span className="text-[11px] font-sans font-medium">
              {lastOperation.type === 'PUSH' ? 'Advance Path' : 'Dead End Backtrack'}
            </span>
          </div>
        ) : (
          <div className="p-2 rounded-xl border border-emerald-200 bg-emerald-50/50 text-xs text-emerald-700 font-mono">
            Stack ready. Click Start or Next Step.
          </div>
        )}
      </div>

      {/* TOP Indicator */}
      <div className="flex items-center justify-between text-xs font-mono font-bold text-emerald-950 bg-emerald-200/90 border border-emerald-300 px-3 py-1.5 rounded-t-xl">
        <span>▲ TOP (Peek Cell)</span>
        <span className="text-[11px] font-normal text-emerald-800">
          Index: {stackItems.length > 0 ? stackItems.length - 1 : '—'}
        </span>
      </div>

      {/* Stack Items Box */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto border-x border-b border-emerald-300 bg-emerald-50/30 p-2 space-y-1.5 min-h-[220px] max-h-[320px] rounded-b-xl"
      >
        {stackItems.length === 0 ? (
          <div className="h-full flex items-center justify-center text-xs text-emerald-600/70 font-mono py-8">
            Stack is empty
          </div>
        ) : (
          reversedItems.map(({ pos, index, isTop }) => (
            <div
              key={`${pos.row}-${pos.col}-${index}`}
              className={`flex items-center justify-between px-3 py-1.5 rounded-lg border text-xs font-mono transition-all ${
                isTop
                  ? 'bg-amber-100 border-amber-400 text-amber-950 font-bold shadow-sm'
                  : 'bg-white border-emerald-200 text-slate-800'
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="text-[11px] text-slate-400 font-normal">[{index}]</span>
                <span>Path ({pos.row}, {pos.col})</span>
              </div>
              {isTop && (
                <span className="text-[10px] bg-amber-200 text-amber-900 px-1.5 py-0.5 rounded-full font-sans font-bold uppercase border border-amber-300">
                  Top
                </span>
              )}
            </div>
          ))
        )}
      </div>

      {/* BOTTOM Indicator */}
      <div className="mt-2 flex items-center justify-between text-xs font-mono text-emerald-800 px-3 py-1 border border-emerald-200 rounded-lg bg-emerald-50/60">
        <span>▼ BOTTOM</span>
        <span className="text-[11px]">Index 0 (Entrance A)</span>
      </div>
    </div>
  );
};
