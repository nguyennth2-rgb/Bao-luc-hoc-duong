import React, { useState, useEffect } from 'react';
import { StudentProfile, MatchingPair } from '../../types';
import { MATCHING_PAIRS } from '../../data/matchingPairs';
import { sounds } from '../../utils/audio';
import confetti from 'canvas-confetti';
import { 
  ArrowLeft, 
  Puzzle, 
  CheckCircle2, 
  Sparkles, 
  RotateCcw, 
  Check, 
  ShieldCheck, 
  ArrowRight,
  HelpCircle
} from 'lucide-react';

interface MatchingGameProps {
  profile: StudentProfile;
  onFinishGame: (gameType: 'matching', score: number, maxScore: number, xpEarned: number) => void;
  onBackToHub: () => void;
}

export const MatchingGame: React.FC<MatchingGameProps> = ({
  profile,
  onFinishGame,
  onBackToHub
}) => {
  const [pairs, setPairs] = useState<MatchingPair[]>([]);
  const [shuffledSolutions, setShuffledSolutions] = useState<{ id: string; solution: string }[]>([]);
  const [selectedLeftId, setSelectedLeftId] = useState<string | null>(null);
  const [selectedRightId, setSelectedRightId] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [wrongPairAnimation, setWrongPairAnimation] = useState<{ left: string; right: string } | null>(null);
  const [score, setScore] = useState(0);
  const [moves, setMoves] = useState(0);

  // Initialize pairs
  useEffect(() => {
    const selected = MATCHING_PAIRS.slice(0, 5);
    setPairs(selected);

    // Shuffle right solutions
    const shuffled = [...selected]
      .map(p => ({ id: p.id, solution: p.solution }))
      .sort(() => Math.random() - 0.5);

    setShuffledSolutions(shuffled);
  }, []);

  const handleLeftClick = (id: string) => {
    if (matchedIds.includes(id)) return;
    sounds.playClick();
    setSelectedLeftId(id);

    if (selectedRightId) {
      checkMatch(id, selectedRightId);
    }
  };

  const handleRightClick = (id: string) => {
    if (matchedIds.includes(id)) return;
    sounds.playClick();
    setSelectedRightId(id);

    if (selectedLeftId) {
      checkMatch(selectedLeftId, id);
    }
  };

  const checkMatch = (leftId: string, rightId: string) => {
    setMoves(prev => prev + 1);

    if (leftId === rightId) {
      // Match found!
      sounds.playCorrect();
      setMatchedIds(prev => {
        const next = [...prev, leftId];
        if (next.length === pairs.length) {
          // All matched!
          setTimeout(() => {
            sounds.playFanfare();
            confetti({
              particleCount: 70,
              spread: 70,
              origin: { y: 0.6 }
            });
          }, 300);
        }
        return next;
      });
      setScore(prev => prev + 30);
      setSelectedLeftId(null);
      setSelectedRightId(null);
    } else {
      // Wrong match
      sounds.playWrong();
      setWrongPairAnimation({ left: leftId, right: rightId });
      setTimeout(() => {
        setWrongPairAnimation(null);
        setSelectedLeftId(null);
        setSelectedRightId(null);
      }, 700);
    }
  };

  const handleFinish = () => {
    const maxScore = pairs.length * 30;
    const finalScore = score;
    const xpEarned = Math.round((finalScore / maxScore) * 150) + 30;
    onFinishGame('matching', finalScore, maxScore, xpEarned);
  };

  const isCompleted = pairs.length > 0 && matchedIds.length === pairs.length;

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-16">
      
      {/* Top Navigation */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBackToHub}
          className="flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-orange-600 bg-white px-3.5 py-2 rounded-2xl border border-slate-200 shadow-xs transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Về Hub Game</span>
        </button>

        <div className="flex items-center gap-2.5 text-xs font-bold">
          <span className="bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full">
            Đã ghép: {matchedIds.length} / {pairs.length} Cặp
          </span>
          <span className="bg-orange-500 text-white px-3 py-1 rounded-full shadow-xs">
            {score} Điểm
          </span>
        </div>
      </div>

      {/* Main Card */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-500 to-teal-600 p-6 text-white text-center">
          <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md mx-auto flex items-center justify-center text-2xl mb-2 shadow-inner">
            🧩
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold font-display">
            Ghép Đôi Kỹ Năng & Giải Pháp An Toàn
          </h2>
          <p className="text-xs text-emerald-100 mt-1 max-w-xl mx-auto">
            Chạm vào một <strong>Tình huống rủi ro (Cột Trái)</strong>, sau đó chạm vào <strong>Giải pháp chuẩn (Cột Phải)</strong> để tạo thành cặp ghép chính xác!
          </p>
        </div>

        <div className="p-6 sm:p-8">
          
          {/* Matching Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Left Column: Situations */}
            <div className="space-y-3">
              <div className="text-xs font-black text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-orange-500" />
                <span>1. Tình huống nguy cơ (Bấm chọn)</span>
              </div>

              {pairs.map((item, index) => {
                const isMatched = matchedIds.includes(item.id);
                const isSelected = selectedLeftId === item.id;
                const isWrong = wrongPairAnimation?.left === item.id;

                let cardStyle = 'border-slate-200 hover:border-orange-300 hover:bg-orange-50/50 bg-white text-slate-800';

                if (isMatched) {
                  cardStyle = 'border-emerald-400 bg-emerald-50/80 text-emerald-900 opacity-60 line-through';
                } else if (isWrong) {
                  cardStyle = 'border-rose-500 bg-rose-50 text-rose-900 animate-shake';
                } else if (isSelected) {
                  cardStyle = 'border-orange-500 bg-orange-50 ring-2 ring-orange-400 text-orange-950 font-bold shadow-md';
                }

                return (
                  <button
                    key={item.id}
                    disabled={isMatched}
                    onClick={() => handleLeftClick(item.id)}
                    className={`w-full p-4 rounded-2xl border text-left transition-all flex items-start gap-3 shadow-xs min-h-[72px] ${cardStyle}`}
                  >
                    <div className={`w-6 h-6 rounded-xl flex items-center justify-center text-xs font-black shrink-0 ${
                      isMatched ? 'bg-emerald-500 text-white' : isSelected ? 'bg-orange-500 text-white' : 'bg-slate-100 text-slate-600'
                    }`}>
                      {isMatched ? <Check className="w-3.5 h-3.5" /> : index + 1}
                    </div>
                    <div className="text-xs sm:text-sm font-semibold leading-relaxed flex-1">
                      {item.situation}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Column: Solutions */}
            <div className="space-y-3">
              <div className="text-xs font-black text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span>2. Giải pháp đúng chuẩn (Bấm ghép)</span>
              </div>

              {shuffledSolutions.map((item, index) => {
                const isMatched = matchedIds.includes(item.id);
                const isSelected = selectedRightId === item.id;
                const isWrong = wrongPairAnimation?.right === item.id;

                let cardStyle = 'border-slate-200 hover:border-emerald-300 hover:bg-emerald-50/50 bg-white text-slate-800';

                if (isMatched) {
                  cardStyle = 'border-emerald-400 bg-emerald-50/80 text-emerald-900 opacity-60';
                } else if (isWrong) {
                  cardStyle = 'border-rose-500 bg-rose-50 text-rose-900 animate-shake';
                } else if (isSelected) {
                  cardStyle = 'border-emerald-500 bg-emerald-50 ring-2 ring-emerald-400 text-emerald-950 font-bold shadow-md';
                }

                return (
                  <button
                    key={item.id}
                    disabled={isMatched}
                    onClick={() => handleRightClick(item.id)}
                    className={`w-full p-4 rounded-2xl border text-left transition-all flex items-start gap-3 shadow-xs min-h-[72px] ${cardStyle}`}
                  >
                    <div className={`w-6 h-6 rounded-xl flex items-center justify-center text-xs font-black shrink-0 ${
                      isMatched ? 'bg-emerald-500 text-white' : isSelected ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-600'
                    }`}>
                      {isMatched ? <Check className="w-3.5 h-3.5" /> : String.fromCharCode(65 + index)}
                    </div>
                    <div className="text-xs sm:text-sm font-semibold leading-relaxed flex-1">
                      {item.solution}
                    </div>
                  </button>
                );
              })}
            </div>

          </div>

          {/* Victory Banner upon completion */}
          {isCompleted && (
            <div className="mt-8 p-6 rounded-3xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white text-center space-y-4 animate-fadeIn shadow-xl">
              <div className="text-4xl">🎉</div>
              <h3 className="text-xl sm:text-2xl font-extrabold font-display">
                Tuyệt Vời! Bạn Đã Ghép Đúng 100% Cặp Kỹ Năng!
              </h3>
              <p className="text-emerald-100 text-xs sm:text-sm max-w-lg mx-auto">
                Bạn đã nắm vững trọn vẹn các quy trình bảo vệ bản thân và trợ giúp bạn bè theo tiêu chuẩn văn minh FPT School.
              </p>
              <div>
                <button
                  onClick={handleFinish}
                  className="bg-white text-emerald-700 hover:bg-emerald-50 font-extrabold px-8 py-3.5 rounded-2xl shadow-lg transition transform hover:-translate-y-0.5 text-sm inline-flex items-center gap-2"
                >
                  <span>Hoàn Tất & Nhận Thưởng (+180 XP)</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
};
