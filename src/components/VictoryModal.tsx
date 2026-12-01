import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Position, GameStats } from '../types/game';
import { Trophy, RotateCcw, CheckCircle2, Footprints, ArrowDownToLine, ArrowUpFromLine, Skull, Clock, Sparkles } from 'lucide-react';

interface VictoryModalProps {
  isOpen: boolean;
  stats: GameStats;
  solutionPath: Position[];
  onPlayAgain: () => void;
}

export const VictoryModal: React.FC<VictoryModalProps> = ({
  isOpen,
  stats,
  solutionPath,
  onPlayAgain,
}) => {
  useEffect(() => {
    if (isOpen) {
      // Fire confetti
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#00ff9d', '#a855f7', '#38bdf8', '#fbbf24'],
      });
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="relative w-full max-w-lg bg-surface border border-emerald-500/40 rounded-3xl p-6 shadow-[0_0_50px_rgba(0,255,157,0.2)] overflow-hidden"
        >
          {/* Top celebratory glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-32 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none" />

          {/* Icon and Title */}
          <div className="text-center relative z-10 mb-5">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: [0, 1.2, 1] }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-tr from-emerald-500/30 to-purple-500/30 border border-emerald-400 text-emerald-300 mb-3 shadow-[0_0_20px_rgba(0,255,157,0.4)]"
            >
              <Trophy className="w-8 h-8 text-yellow-300" />
            </motion.div>

            <h2 className="text-2xl sm:text-3xl font-black font-mono text-white tracking-wide">
              THE SPIDER IS FREE!
            </h2>
            <p className="text-xs sm:text-sm text-emerald-300/90 mt-1 font-medium">
              Maze successfully escaped through Depth-First Search & Stack Backtracking
            </p>
          </div>

          {/* Stats Summary Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 my-4">
            <div className="p-2.5 rounded-xl bg-surface-elevated/70 border border-surface-border text-center">
              <span className="text-[10px] text-gray-400 font-mono block">MOVES</span>
              <span className="text-lg font-mono font-bold text-gray-100">{stats.moves}</span>
            </div>

            <div className="p-2.5 rounded-xl bg-surface-elevated/70 border border-surface-border text-center">
              <span className="text-[10px] text-emerald-400 font-mono block">PUSH OPS</span>
              <span className="text-lg font-mono font-bold text-emerald-400">{stats.pushCount}</span>
            </div>

            <div className="p-2.5 rounded-xl bg-surface-elevated/70 border border-surface-border text-center">
              <span className="text-[10px] text-red-400 font-mono block">POP OPS</span>
              <span className="text-lg font-mono font-bold text-red-400">{stats.popCount}</span>
            </div>

            <div className="p-2.5 rounded-xl bg-surface-elevated/70 border border-surface-border text-center">
              <span className="text-[10px] text-amber-400 font-mono block">DEAD ENDS</span>
              <span className="text-lg font-mono font-bold text-amber-400">{stats.deadEnds}</span>
            </div>
          </div>

          {/* Solution Path Summary */}
          <div className="my-4 p-3 rounded-2xl bg-[#090b14] border border-surface-border">
            <div className="flex items-center justify-between text-xs font-mono mb-2">
              <span className="text-purple-300 font-bold flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                FINAL SOLUTION PATH ({solutionPath.length} CELLS)
              </span>
              <span className="text-[10px] text-gray-500 font-mono">
                Top of Stack = Exit B
              </span>
            </div>

            {/* Scrollable path sequence */}
            <div className="max-h-24 overflow-y-auto font-mono text-[11px] text-gray-300 flex flex-wrap gap-1.5 p-1 bg-surface-elevated/40 rounded-xl border border-surface-border/60">
              {solutionPath.map((pos, idx) => (
                <span
                  key={`${pos.row}-${pos.col}-${idx}`}
                  className={`px-1.5 py-0.5 rounded ${
                    idx === 0
                      ? 'bg-emerald-950/80 text-emerald-300 border border-emerald-500/40 font-bold'
                      : idx === solutionPath.length - 1
                      ? 'bg-purple-950/80 text-purple-300 border border-purple-500/40 font-bold'
                      : 'bg-surface-elevated text-gray-300 border border-surface-border'
                  }`}
                >
                  ({pos.row},{pos.col})
                  {idx < solutionPath.length - 1 && ' →'}
                </span>
              ))}
            </div>
          </div>

          {/* Footer Actions */}
          <div className="mt-5 flex items-center justify-center gap-3">
            <button
              onClick={onPlayAgain}
              className="w-full flex items-center justify-center gap-2 py-3 px-6 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-bold text-sm transition-all shadow-[0_0_20px_rgba(16,185,129,0.4)] active:scale-95"
            >
              <RotateCcw className="w-4 h-4" />
              PLAY AGAIN
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
