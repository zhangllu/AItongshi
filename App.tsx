import React, { useState } from 'react';
import { GameState } from './types';
import { LEVELS } from './constants';
import GameCanvas from './components/GameCanvas';
import { Brain, Zap, RefreshCw, Trophy, Heart, Play, AlertCircle, Microscope, Home } from 'lucide-react';

export default function App() {
  const [gameState, setGameState] = useState<GameState>(GameState.MENU);
  const [currentLevelIdx, setCurrentLevelIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  
  const currentLevel = LEVELS[currentLevelIdx];

  const startGame = (levelIndex: number) => {
    setCurrentLevelIdx(levelIndex);
    setScore(0);
    // Reset lives based on difficulty. Let's give 3 lives for now.
    setLives(3); 
    setGameState(GameState.PLAYING);
  };

  const handleScore = (points: number) => {
    setScore(prev => prev + points);
  };

  const handleLifeLost = () => {
    if (lives > 1) {
      setLives(prev => prev - 1);
    } else {
      setLives(0);
      setGameState(GameState.GAME_OVER);
    }
  };

  const handleLevelComplete = () => {
    setGameState(GameState.LEVEL_COMPLETE);
  };

  const handleGameOver = () => {
    setGameState(GameState.GAME_OVER);
  };

  const nextLevel = () => {
    if (currentLevelIdx < LEVELS.length - 1) {
      startGame(currentLevelIdx + 1);
    } else {
      // Loop back to first level or show a grand victory screen
      startGame(0); 
    }
  };

  const goHome = () => {
    setGameState(GameState.MENU);
  };

  const retryLevel = () => {
    startGame(currentLevelIdx);
  };

  return (
    <div className="w-full h-screen bg-slate-900 text-white overflow-hidden relative font-sans select-none flex flex-col">
      
      {/* Background - Lab Style */}
      <div className="absolute inset-0 bg-[#0f172a] z-0">
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-10" 
             style={{ backgroundImage: 'radial-gradient(#4b5563 1px, transparent 1px)', backgroundSize: '30px 30px' }}>
        </div>
        {/* Ambient Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-900/20 rounded-full blur-3xl pointer-events-none"></div>
      </div>

      {/* --- MENU SCREEN --- */}
      {gameState === GameState.MENU && (
        <div className="relative z-10 flex flex-col items-center justify-center h-full p-4 animate-fade-in">
          <div className="mb-10 flex flex-col items-center text-center">
             <div className="bg-gradient-to-br from-blue-500 to-violet-600 p-6 rounded-2xl mb-6 shadow-2xl shadow-blue-500/20 transform -rotate-3">
                <Microscope size={64} className="text-white" />
             </div>
             <h1 className="text-5xl font-extrabold tracking-tight mb-3 text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-violet-200">
               AI 鉴定实验室
             </h1>
             <p className="text-slate-400 text-lg max-w-md">欢迎来到未来实验室。你的任务是分析物品，判断它们是“真正的 AI”还是“普通机器”。</p>
          </div>

          <div className="grid gap-4 w-full max-w-md">
            {LEVELS.map((level, idx) => (
              <button
                key={level.level}
                onClick={() => startGame(idx)}
                className="group relative flex items-center p-5 bg-slate-800/80 hover:bg-slate-700 border border-slate-700 rounded-xl transition-all hover:scale-105 active:scale-95 overflow-hidden"
              >
                <div className={`absolute left-0 top-0 bottom-0 w-1 ${idx === 0 ? 'bg-green-500' : idx === 1 ? 'bg-blue-500' : 'bg-purple-500'}`} />
                
                <div className={`mr-4 p-3 rounded-lg bg-slate-900`}>
                   <span className="font-mono font-bold text-slate-300">LV.{level.level}</span>
                </div>
                <div className="text-left flex-1">
                  <h3 className="font-bold text-lg text-slate-200 group-hover:text-white transition-colors">{level.name}</h3>
                  <p className="text-xs text-slate-500">{level.description}</p>
                </div>
                <Play className="opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all text-blue-400" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* --- PLAYING SCREEN --- */}
      {gameState === GameState.PLAYING && (
        <>
          {/* Header / HUD */}
          <div className="relative z-20 flex justify-between items-center p-6 bg-slate-900/50 backdrop-blur-md border-b border-slate-800">
            <div className="flex items-center gap-4">
              <button onClick={goHome} className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors">
                <Home size={20} />
              </button>
              <div>
                <h2 className="text-sm font-bold text-slate-400 tracking-wider uppercase">{currentLevel.name}</h2>
                <div className="text-xs text-slate-500">LEVEL {currentLevel.level}</div>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2 bg-slate-800/80 px-4 py-2 rounded-full border border-slate-700">
                 <Trophy size={18} className="text-yellow-400" />
                 <span className="font-mono font-bold text-xl">{score}</span>
              </div>
              <div className="flex items-center gap-1">
                {[...Array(3)].map((_, i) => (
                  <Heart 
                    key={i} 
                    size={24} 
                    className={`${i < lives ? 'text-red-500 fill-red-500' : 'text-slate-700 fill-slate-800'} transition-all`} 
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Game Area */}
          <div className="flex-1 relative z-10 overflow-hidden">
            <GameCanvas 
              difficulty={currentLevel}
              lives={lives}
              score={score}
              onScore={handleScore}
              onLifeLost={handleLifeLost}
              onLevelComplete={handleLevelComplete}
              onGameOver={handleGameOver}
            />
          </div>
        </>
      )}

      {/* --- GAME OVER SCREEN --- */}
      {gameState === GameState.GAME_OVER && (
        <div className="relative z-30 flex flex-col items-center justify-center h-full p-4 animate-fade-in bg-slate-900/90 backdrop-blur-sm">
          <div className="bg-slate-800 p-8 rounded-3xl border border-slate-700 shadow-2xl max-w-sm w-full text-center">
            <AlertCircle size={64} className="text-red-500 mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-white mb-2">研究中止</h2>
            <p className="text-slate-400 mb-8">别灰心，科学研究总是伴随着失败。再试一次，你一定能行！</p>
            
            <div className="flex gap-4">
              <button onClick={goHome} className="flex-1 py-3 rounded-xl font-bold text-slate-400 hover:bg-slate-700 transition-colors">
                返回首页
              </button>
              <button onClick={retryLevel} className="flex-1 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold shadow-lg shadow-blue-500/25 transition-all flex items-center justify-center gap-2">
                <RefreshCw size={18} /> 重试
              </button>
            </div>
          </div>
        </div>
      )}

      {/* --- LEVEL COMPLETE SCREEN --- */}
      {gameState === GameState.LEVEL_COMPLETE && (
        <div className="relative z-30 flex flex-col items-center justify-center h-full p-4 animate-fade-in bg-slate-900/90 backdrop-blur-sm">
          <div className="bg-slate-800 p-8 rounded-3xl border border-slate-700 shadow-2xl max-w-sm w-full text-center relative overflow-hidden">
             {/* Confetti effect background (simplified) */}
             <div className="absolute inset-0 bg-gradient-to-b from-yellow-500/10 to-transparent pointer-events-none"></div>

            <Trophy size={64} className="text-yellow-400 mx-auto mb-4 animate-bounce" />
            <h2 className="text-3xl font-bold text-white mb-2">研究完成！</h2>
            <p className="text-slate-400 mb-2">恭喜你完成了 {currentLevel.name} 的课题。</p>
            <div className="text-2xl font-mono font-bold text-yellow-400 mb-8">得分: {score}</div>
            
            <button 
              onClick={nextLevel} 
              className="w-full py-4 bg-green-600 hover:bg-green-500 text-white rounded-xl font-bold text-lg shadow-lg shadow-green-500/30 transition-all flex items-center justify-center gap-2"
            >
              {currentLevelIdx < LEVELS.length - 1 ? '下一关' : '回到首页'} <Play size={20} />
            </button>
          </div>
        </div>
      )}

    </div>
  );
}