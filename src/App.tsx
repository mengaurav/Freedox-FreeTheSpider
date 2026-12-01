import React from 'react';
import { useGame } from './hooks/useGame';
import { Header } from './components/Header';
import { MazeGrid } from './components/MazeGrid';
import { StackVisualizer } from './components/StackVisualizer';
import { GameControls } from './components/GameControls';
import { ResultBanner } from './components/ResultBanner';

export function App() {
  const {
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
  } = useGame();

  const isSolved = status === 'solved';

  return (
    <div className="min-h-screen garden-environment-bg text-slate-800 flex flex-col font-sans relative overflow-x-hidden">
      {/* Garden Sky Clouds & Sun Effect */}
      <div className="absolute top-0 inset-x-0 h-48 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-4 right-10 w-24 h-24 rounded-full bg-amber-300/40 blur-2xl" />
        <div className="absolute top-4 left-6 w-36 h-14 bg-white/70 rounded-full blur-xs" />
        <div className="absolute top-8 left-24 w-28 h-16 bg-white/60 rounded-full blur-xs" />
        <div className="absolute top-6 right-20 w-44 h-16 bg-white/70 rounded-full blur-xs" />
      </div>

      {/* Decorative Garden Trees & Flower Accents at Top */}
      <div className="w-full flex justify-between px-4 sm:px-8 pt-1 text-xl sm:text-2xl select-none pointer-events-none relative z-10 opacity-90">
        <span>🌳 🌻 🌷</span>
        <span className="hidden sm:inline">🌸 🌿 🦋 🌿 🌸</span>
        <span>🌷 🌻 🌳</span>
      </div>

      {/* 1. Garden Header */}
      <div className="relative z-20 max-w-6xl w-full mx-auto px-3 sm:px-6 mt-1">
        <Header status={status} onReset={resetGame} />
      </div>

      {/* 2. Main Mobile-Responsive Layout */}
      <main className="flex-1 max-w-6xl w-full mx-auto p-2.5 sm:p-6 flex flex-col gap-4 sm:gap-5 relative z-20">
        {/* Victory Banner when exit reached */}
        <ResultBanner
          isSolved={isSolved}
          stats={stats}
          solutionPath={solutionPath}
          onReset={resetGame}
        />

        {/* Two-Column Garden Layout (Stacks naturally on mobile) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-start">
          {/* LEFT SIDE: Realistic Hedge Maze with Touch Swipe & Minecraft Path */}
          <section className="lg:col-span-7 flex flex-col gap-2">
            <div className="flex items-center justify-between px-2.5 py-1.5 bg-white/85 backdrop-blur-xs rounded-2xl border-2 border-emerald-300 shadow-sm">
              <h2 className="text-xs sm:text-sm font-black text-emerald-950 uppercase tracking-wide flex items-center gap-1.5 font-sans">
                <span>🌾</span> Realistic Hedge Maze ({maze.rows}×{maze.cols})
              </h2>
              <span className="text-[11px] sm:text-xs text-amber-950 font-mono bg-amber-200/90 px-2 py-0.5 rounded-full border border-amber-400 font-bold">
                Entrance <strong>A</strong> ➔ Pavilion <strong>B</strong>
              </span>
            </div>

            <MazeGrid
              grid={maze.cells}
              spiderPos={spiderPos}
              visitedSet={visitedSet}
              deadEndSet={deadEndSet}
              stackPath={stackPath}
              solutionPath={solutionPath}
              startPos={maze.start}
              exitPos={maze.exit}
              isSolved={isSolved}
              onMoveManual={moveSpiderManual}
            />
          </section>

          {/* RIGHT SIDE: Garden Trellis Stack & Controls */}
          <section className="lg:col-span-5 flex flex-col gap-4">
            {/* Controls with Mode Switcher (Manual & Auto), Mobile Thumb D-Pad, Size Selector */}
            <GameControls
              mode={mode}
              status={status}
              speed={speed}
              mazeSize={mazeSize}
              onModeChange={setMode}
              onMoveManual={moveSpiderManual}
              onStart={startAutoSolve}
              onPause={pauseAutoSolve}
              onReset={resetGame}
              onNextStep={stepForward}
              onSpeedChange={changeSpeed}
              onSizeChange={changeMazeSize}
              onRegenerate={regenerateMaze}
            />

            {/* Vertical Stack Visualizer */}
            <StackVisualizer
              stackItems={stackPath}
              lastOperation={lastOperation}
            />
          </section>
        </div>
      </main>

      {/* Garden Bottom Fence & Flower Beds */}
      <div className="w-full flex justify-between px-3 py-1 text-xl sm:text-2xl select-none pointer-events-none relative z-10 opacity-90 overflow-hidden">
        <span>🌻 🌷 🌾 🌼 🌿 🌸 🌻</span>
        <span className="hidden md:inline">🌷 🌾 🌼 🌿 🌸 🌻 🌷 🌾 🌼</span>
        <span>🌿 🌸 🌻 🌷 🌾 🌼 🌿</span>
      </div>

      {/* Garden Footer */}
      <footer className="w-full bg-[#1b4332] text-emerald-100 py-3 text-center text-xs border-t-4 border-[#081c15] relative z-20">
        🌱 Freedox: Free the Spider • Realistic Botanical Garden Maze • Mobile Touch Optimized
      </footer>
    </div>
  );
}

export default App;
