import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Layers, ArrowDownToLine, ArrowUpFromLine, GitFork, Undo2, Code2, Plus, Minus, RotateCcw } from 'lucide-react';
import { Stack } from '../algorithms/Stack';

interface DSALearnModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DSALearnModal: React.FC<DSALearnModalProps> = ({ isOpen, onClose }) => {
  // Mini interactive demo stack
  const [demoStack] = useState(() => new Stack<string>(8));
  const [demoItems, setDemoItems] = useState<string[]>(['Cell (0,0)', 'Cell (0,1)', 'Cell (0,2)']);
  const [nextNumber, setNextNumber] = useState(3);
  const [demoActionMsg, setDemoActionMsg] = useState('Interactive playground: Try PUSH or POP!');

  const handleDemoPush = () => {
    if (demoItems.length >= 7) {
      setDemoActionMsg('Stack Full! POP items before pushing more.');
      return;
    }
    const newItem = `Cell (0,${nextNumber})`;
    setNextNumber((prev) => prev + 1);
    setDemoItems((prev) => [...prev, newItem]);
    setDemoActionMsg(`PUSH ${newItem} onto TOP of stack (LIFO).`);
  };

  const handleDemoPop = () => {
    if (demoItems.length === 0) {
      setDemoActionMsg('Stack Empty! Cannot POP (Underflow).');
      return;
    }
    const popped = demoItems[demoItems.length - 1];
    setDemoItems((prev) => prev.slice(0, -1));
    setDemoActionMsg(`POP ${popped} from TOP - Backtracking to previous cell!`);
  };

  const handleDemoReset = () => {
    setDemoItems(['Cell (0,0)', 'Cell (0,1)', 'Cell (0,2)']);
    setNextNumber(3);
    setDemoActionMsg('Reset interactive stack.');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="relative w-full max-w-2xl bg-surface border border-surface-border rounded-3xl p-6 shadow-2xl max-h-[90vh] overflow-y-auto scrollbar-thin scrollbar-thumb-surface-border"
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-surface-border">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-purple-500/20 border border-purple-500/40 text-purple-400">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white font-mono">
                DSA LAB: STACK & DFS IN FREEDOX
              </h2>
              <p className="text-xs text-gray-400">
                Core Data Structures & Algorithms Concepts Explained
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-surface-elevated text-gray-400 hover:text-white transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content sections */}
        <div className="space-y-4 my-5 text-xs text-gray-300">
          {/* Card 1: Stack & LIFO */}
          <div className="p-4 rounded-2xl bg-surface-elevated/50 border border-surface-border">
            <h3 className="text-sm font-bold text-purple-300 flex items-center gap-2 mb-1.5">
              <Layers className="w-4 h-4 text-purple-400" />
              1. The Stack Data Structure (LIFO)
            </h3>
            <p className="leading-relaxed text-gray-300">
              A <strong>Stack</strong> is a linear data structure that operates under the <strong>LIFO (Last In, First Out)</strong> principle. 
              The last coordinate added to the stack is always the first one to be removed. In FREEDOX, this represents the spider's path trace.
            </p>
          </div>

          {/* Card 2: PUSH and POP */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3.5 rounded-2xl bg-emerald-950/20 border border-emerald-500/30">
              <h4 className="text-xs font-bold text-emerald-400 flex items-center gap-1.5 mb-1">
                <ArrowDownToLine className="w-4 h-4" />
                PUSH Operation
              </h4>
              <p className="text-gray-300 text-[11px] leading-relaxed">
                When the spider advances into an unvisited neighbor cell with no wall, its coordinate <code className="text-emerald-300 font-mono">(r, c)</code> is <strong>PUSHED</strong> onto the top of the stack.
              </p>
            </div>

            <div className="p-3.5 rounded-2xl bg-red-950/20 border border-red-500/30">
              <h4 className="text-xs font-bold text-red-400 flex items-center gap-1.5 mb-1">
                <ArrowUpFromLine className="w-4 h-4" />
                POP (Backtracking)
              </h4>
              <p className="text-gray-300 text-[11px] leading-relaxed">
                When the spider reaches a <strong>dead end</strong> (all adjacent paths are blocked by walls or already visited), the current cell is <strong>POPPED</strong> and marked in red, reverting the spider to the previous decision point.
              </p>
            </div>
          </div>

          {/* Interactive Stack Playground */}
          <div className="p-4 rounded-2xl bg-[#090b14] border border-surface-border">
            <div className="flex items-center justify-between mb-3">
              <span className="font-mono font-bold text-xs text-gray-200 flex items-center gap-1.5">
                <Code2 className="w-3.5 h-3.5 text-cyan-400" />
                INTERACTIVE LIFO PLAYGROUND
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={handleDemoPush}
                  className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-mono text-[11px] font-bold flex items-center gap-1"
                >
                  <Plus className="w-3 h-3" /> PUSH
                </button>
                <button
                  onClick={handleDemoPop}
                  className="px-2.5 py-1 rounded-lg bg-red-600 hover:bg-red-500 text-white font-mono text-[11px] font-bold flex items-center gap-1"
                >
                  <Minus className="w-3 h-3" /> POP
                </button>
                <button
                  onClick={handleDemoReset}
                  className="p-1 rounded-lg bg-surface-elevated hover:bg-gray-700 text-gray-400"
                  title="Reset"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Mini Stack Frames */}
            <div className="flex items-center gap-2 overflow-x-auto p-2 bg-surface rounded-xl border border-surface-border min-h-[50px]">
              <span className="text-[10px] font-mono text-gray-500">BOTTOM ➔</span>
              {demoItems.map((item, idx) => (
                <span
                  key={idx}
                  className={`px-2 py-1 rounded-lg font-mono text-[11px] border ${
                    idx === demoItems.length - 1
                      ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400 font-bold'
                      : 'bg-surface-elevated text-gray-300 border-surface-border'
                  }`}
                >
                  {item}
                  {idx === demoItems.length - 1 && ' (TOP)'}
                </span>
              ))}
              {demoItems.length === 0 && (
                <span className="text-gray-500 italic text-[11px]">Stack is empty</span>
              )}
            </div>

            <p className="mt-2 text-[11px] font-mono text-cyan-300/80 bg-cyan-950/20 px-2 py-1 rounded border border-cyan-800/40">
              {demoActionMsg}
            </p>
          </div>

          {/* Iterative DFS Explanation */}
          <div className="p-4 rounded-2xl bg-surface-elevated/50 border border-surface-border">
            <h3 className="text-sm font-bold text-indigo-300 flex items-center gap-2 mb-1.5">
              <GitFork className="w-4 h-4 text-indigo-400" />
              2. Iterative Depth-First Search (No Recursion)
            </h3>
            <p className="leading-relaxed text-gray-300">
              Instead of using the compiler call stack through recursive functions, FREEDOX uses an explicit <code>Stack&lt;Position&gt;</code> class. 
              This allows frame-by-frame visualization, pausing, single-stepping, and complete inspection of memory at any given tick!
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-3 border-t border-surface-border flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-semibold text-xs transition-all shadow-md"
          >
            Got It, Back to Game
          </button>
        </div>
      </motion.div>
    </div>
  );
};
