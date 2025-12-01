import React, { useState, useEffect, useMemo } from 'react';
import { Difficulty, GameItemConfig, ItemType } from '../types';
import { ITEMS_DB, COLORS } from '../constants';
import { Bot, Zap, CheckCircle2, XCircle, ArrowRight, BrainCircuit, Cog } from 'lucide-react';

interface GameCanvasProps {
  difficulty: Difficulty;
  onScore: (points: number) => void;
  onLifeLost: () => void;
  onLevelComplete: () => void;
  onGameOver: () => void;
  lives: number;
  score: number;
}

const GameCanvas: React.FC<GameCanvasProps> = ({
  difficulty,
  onScore,
  onLifeLost,
  onLevelComplete,
  onGameOver,
  lives,
  score
}) => {
  // --- State ---
  const [itemQueue, setItemQueue] = useState<GameItemConfig[]>([]);
  const [currentItem, setCurrentItem] = useState<GameItemConfig | null>(null);
  const [completedCount, setCompletedCount] = useState(0);
  
  // Feedback Modal State
  const [showFeedback, setShowFeedback] = useState(false);
  const [lastChoiceCorrect, setLastChoiceCorrect] = useState(false);
  const [lastChoiceType, setLastChoiceType] = useState<ItemType | null>(null);

  // Animation States
  const [animatingOut, setAnimatingOut] = useState<'left' | 'right' | null>(null);

  // --- Initialization ---
  useEffect(() => {
    // Filter items for this level and shuffle
    const levelItems = ITEMS_DB.filter(item => difficulty.itemPoolIds.includes(item.id));
    // Simple shuffle
    const shuffled = [...levelItems].sort(() => Math.random() - 0.5);
    setItemQueue(shuffled);
    setCurrentItem(shuffled[0]);
    setCompletedCount(0);
    setShowFeedback(false);
    setAnimatingOut(null);
  }, [difficulty]);

  // --- Logic ---

  const handleChoice = (chosenType: ItemType) => {
    if (!currentItem || showFeedback) return;

    const isCorrect = currentItem.type === chosenType;
    setLastChoiceCorrect(isCorrect);
    setLastChoiceType(chosenType);
    
    // Animate Card
    setAnimatingOut(chosenType === ItemType.NON_AI ? 'left' : 'right');

    // Show Feedback after short delay to allow animation start
    setTimeout(() => {
      setShowFeedback(true);
      
      if (isCorrect) {
        onScore(100);
      } else {
        onLifeLost();
      }
    }, 400);
  };

  const handleNextItem = () => {
    setShowFeedback(false);
    setAnimatingOut(null);

    // Check Win/Loss conditions
    if (lives <= 0) {
      // Handled by parent, but safety check
      onGameOver();
      return;
    }

    const nextCount = completedCount + 1;
    setCompletedCount(nextCount);

    if (nextCount >= difficulty.itemsToPass) {
      onLevelComplete();
    } else {
      // Get next item
      const nextIndex = nextCount;
      if (nextIndex < itemQueue.length) {
        setCurrentItem(itemQueue[nextIndex]);
      } else {
        // Fallback if ran out of items but not itemsToPass (shouldn't happen with correct config)
        onLevelComplete();
      }
    }
  };

  // --- Render Helpers ---

  if (!currentItem) return <div className="flex justify-center items-center h-full text-white">Loading data...</div>;

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center p-4">
      
      {/* Progress Bar */}
      <div className="absolute top-24 w-full max-w-md h-2 bg-slate-700/50 rounded-full overflow-hidden backdrop-blur-sm">
        <div 
          className="h-full bg-blue-500 transition-all duration-500" 
          style={{ width: `${(completedCount / difficulty.itemsToPass) * 100}%` }}
        />
      </div>
      <div className="absolute top-28 text-slate-400 text-xs font-mono">
        进度: {completedCount} / {difficulty.itemsToPass}
      </div>

      {/* --- Main Card Area --- */}
      <div className="relative z-10 perspective-1000">
        <div 
          className={`
            w-80 h-96 bg-white rounded-2xl shadow-2xl flex flex-col items-center p-6 text-slate-800
            transition-all duration-500 ease-out transform
            ${animatingOut === 'left' ? '-translate-x-[150%] rotate-[-20deg] opacity-0' : ''}
            ${animatingOut === 'right' ? 'translate-x-[150%] rotate-[20deg] opacity-0' : ''}
            ${!animatingOut ? 'hover:scale-105' : ''}
          `}
        >
          {/* Card Header */}
          <div className="w-full flex justify-between items-center mb-6 border-b border-slate-100 pb-4">
             <div className="text-xs font-bold text-slate-400 tracking-wider">ITEM #{completedCount + 1}</div>
             <div className="bg-slate-100 p-2 rounded-full">
                {currentItem.type === ItemType.AI ? (
                  // Secretly show icon type? No, that spoils it. Just a generic icon.
                  <div className="w-4 h-4 rounded-full bg-slate-300" /> 
                ) : (
                  <div className="w-4 h-4 rounded-full bg-slate-300" />
                )}
             </div>
          </div>

          {/* Card Content */}
          <div className="flex-1 flex flex-col items-center justify-center text-center">
             <div className="mb-6 p-4 bg-slate-50 rounded-full border-2 border-slate-100">
                {/* Visual placeholder since we don't have images for all */}
                <span className="text-4xl">📦</span>
             </div>
             <h2 className="text-3xl font-bold mb-2 text-slate-800">{currentItem.text}</h2>
             <p className="text-slate-500 text-sm leading-relaxed">{currentItem.description}</p>
          </div>

          <div className="text-xs text-slate-300 mt-4">仔细观察，它是如何工作的？</div>
        </div>
      </div>

      {/* --- Controls --- */}
      <div className="absolute bottom-12 w-full max-w-2xl flex justify-between gap-8 px-4">
        {/* Left Button (Not AI) */}
        <button
          onClick={() => handleChoice(ItemType.NON_AI)}
          disabled={!!animatingOut}
          className="group flex-1 bg-slate-700/80 hover:bg-slate-600 border-2 border-slate-500 hover:border-slate-400 backdrop-blur-md rounded-2xl p-6 flex flex-col items-center transition-all hover:-translate-y-1 active:scale-95 disabled:opacity-50"
        >
          <Cog size={32} className="mb-2 text-slate-300 group-hover:text-white transition-colors" />
          <span className="text-xl font-bold text-slate-200">普通机器</span>
          <span className="text-xs text-slate-400 mt-1">按固定规则运行</span>
        </button>

        {/* Right Button (AI) */}
        <button
          onClick={() => handleChoice(ItemType.AI)}
          disabled={!!animatingOut}
          className="group flex-1 bg-violet-600/80 hover:bg-violet-500 border-2 border-violet-400 hover:border-violet-300 backdrop-blur-md rounded-2xl p-6 flex flex-col items-center transition-all hover:-translate-y-1 active:scale-95 disabled:opacity-50"
        >
          <BrainCircuit size={32} className="mb-2 text-violet-200 group-hover:text-white transition-colors" />
          <span className="text-xl font-bold text-white">人工智能</span>
          <span className="text-xs text-violet-200 mt-1">能学习、思考</span>
        </button>
      </div>

      {/* --- Feedback Overlay (Modal) --- */}
      {showFeedback && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl m-4 transform animate-scale-in border-4 border-opacity-50"
               style={{ borderColor: lastChoiceCorrect ? COLORS.SUCCESS : COLORS.ERROR }}>
            
            <div className="flex flex-col items-center text-center">
              {lastChoiceCorrect ? (
                <CheckCircle2 size={64} className="text-green-500 mb-4" />
              ) : (
                <XCircle size={64} className="text-red-500 mb-4" />
              )}
              
              <h3 className={`text-2xl font-bold mb-2 ${lastChoiceCorrect ? 'text-green-600' : 'text-red-600'}`}>
                {lastChoiceCorrect ? '判断正确！' : '判断错误'}
              </h3>
              
              <div className="bg-slate-50 p-4 rounded-xl w-full mb-6 border border-slate-100">
                <p className="text-slate-800 font-medium text-lg mb-1">{currentItem.text}</p>
                <div className="flex justify-center items-center gap-2 mb-3">
                  <span className="text-sm text-slate-400">实际上是:</span>
                  <span className={`px-2 py-0.5 rounded text-xs font-bold text-white ${currentItem.type === ItemType.AI ? 'bg-violet-500' : 'bg-slate-500'}`}>
                    {currentItem.type === ItemType.AI ? '人工智能 AI' : '普通自动化'}
                  </span>
                </div>
                <p className="text-slate-600 text-sm leading-relaxed text-left bg-white p-3 rounded-lg border border-slate-200">
                  💡 <strong>知识点：</strong><br/>
                  {currentItem.reason}
                </p>
              </div>

              <button 
                onClick={handleNextItem}
                className="w-full py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold text-lg shadow-lg shadow-blue-500/30 transition-all flex items-center justify-center gap-2"
              >
                继续 <ArrowRight size={20} />
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default GameCanvas;
