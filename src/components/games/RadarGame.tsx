import React, { useState } from 'react';
import { StudentProfile, BullyingRadarItem, BullyingCategory } from '../../types';
import { RADAR_ITEMS } from '../../data/radarItems';
import { sounds } from '../../utils/audio';
import confetti from 'canvas-confetti';
import { 
  ArrowLeft, 
  Target, 
  Flame, 
  CheckCircle2, 
  XCircle, 
  ArrowRight, 
  ShieldAlert, 
  Sparkles,
  HelpCircle,
  Award
} from 'lucide-react';

interface RadarGameProps {
  profile: StudentProfile;
  onFinishGame: (gameType: 'radar', score: number, maxScore: number, xpEarned: number) => void;
  onBackToHub: () => void;
}

const CATEGORIES: { id: BullyingCategory; name: string; emoji: string; color: string }[] = [
  { id: 'physical', name: 'Bạo lực Thể chất', emoji: '🛑', color: 'bg-red-500 hover:bg-red-600 text-white' },
  { id: 'emotional', name: 'Bạo lực Tinh thần & Cô lập', emoji: '🧠', color: 'bg-purple-500 hover:bg-purple-600 text-white' },
  { id: 'verbal', name: 'Bạo lực Ngôn từ', emoji: '🗣️', color: 'bg-amber-500 hover:bg-amber-600 text-white' },
  { id: 'cyber', name: 'Bạo lực Mạng (Cyber)', emoji: '🌐', color: 'bg-sky-500 hover:bg-sky-600 text-white' },
  { id: 'healthy_joke', name: 'Trêu đùa Lành mạnh', emoji: '💚', color: 'bg-emerald-500 hover:bg-emerald-600 text-white' },
];

export const RadarGame: React.FC<RadarGameProps> = ({
  profile,
  onFinishGame,
  onBackToHub
}) => {
  // Filter for grade or fallback to all items
  const gradeItems = RADAR_ITEMS.filter(r => r.grades.includes(profile.grade));
  const items = gradeItems.length >= 6 ? gradeItems.slice(0, 8) : RADAR_ITEMS.slice(0, 8);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedCat, setSelectedCat] = useState<BullyingCategory | null>(null);
  const [hasAnswered, setHasAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [highestStreak, setHighestStreak] = useState(0);

  const currentItem = items[currentIndex];
  const maxScore = items.length * 20;

  const handleSelectCategory = (catId: BullyingCategory) => {
    if (hasAnswered) return;
    setSelectedCat(catId);
    setHasAnswered(true);

    const isCorrect = catId === currentItem.category;

    if (isCorrect) {
      sounds.playCorrect();
      const nextStreak = streak + 1;
      setStreak(nextStreak);
      if (nextStreak > highestStreak) setHighestStreak(nextStreak);

      // Streak multiplier bonus
      const bonus = nextStreak >= 3 ? 5 : 0;
      setScore(prev => prev + 20 + bonus);

      if (nextStreak >= 3) {
        confetti({
          particleCount: 30,
          spread: 50,
          origin: { y: 0.6 }
        });
      }
    } else {
      sounds.playWrong();
      setStreak(0);
      setScore(prev => Math.max(0, prev + 5)); // encouraging small partial point for participation
    }
  };

  const handleNext = () => {
    sounds.playClick();
    if (currentIndex < items.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedCat(null);
      setHasAnswered(false);
    } else {
      sounds.playFanfare();
      const finalScore = score;
      const xpEarned = Math.round((finalScore / (maxScore + 40)) * 150) + 30;
      onFinishGame('radar', finalScore, maxScore, xpEarned);
    }
  };

  const isCorrectAnswer = selectedCat === currentItem.category;

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-16">
      
      {/* Top Navigation & Status */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBackToHub}
          className="flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-orange-600 bg-white px-3.5 py-2 rounded-2xl border border-slate-200 shadow-xs transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Về Hub Game</span>
        </button>

        <div className="flex items-center gap-2.5 text-xs font-bold">
          {streak >= 2 && (
            <span className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-3 py-1 rounded-full flex items-center gap-1 animate-bounce">
              <Flame className="w-3.5 h-3.5 fill-current" />
              <span>Combo x{streak}</span>
            </span>
          )}
          <span className="bg-sky-100 text-sky-800 px-3 py-1 rounded-full">
            Hành vi {currentIndex + 1} / {items.length}
          </span>
          <span className="bg-orange-500 text-white px-3 py-1 rounded-full shadow-xs">
            {score} Điểm
          </span>
        </div>
      </div>

      {/* Main Radar Card */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
        
        {/* Radar Header */}
        <div className="bg-gradient-to-r from-sky-500 to-blue-600 p-6 text-white text-center relative overflow-hidden">
          <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-white/10 rounded-full blur-xl pointer-events-none" />
          <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md mx-auto flex items-center justify-center text-2xl mb-2 shadow-inner">
            🎯
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold font-display">
            Radar Quét & Phân Loại Hành Vi
          </h2>
          <p className="text-xs text-sky-100 mt-1">
            Đọc kỹ hành vi dưới đây và xác định xem đây thuộc dạng hành vi nào nhé!
          </p>
        </div>

        {/* Statement Card */}
        <div className="p-6 sm:p-8 space-y-6">
          <div className="p-6 rounded-2xl bg-sky-50/60 border border-sky-100 text-center space-y-2">
            <span className="text-[10px] font-black uppercase tracking-widest text-sky-600 bg-white px-3 py-1 rounded-full shadow-xs border border-sky-100">
              Hành vi quan sát được
            </span>
            <p className="text-base sm:text-xl font-bold text-slate-800 leading-relaxed pt-2">
              "{currentItem.statement}"
            </p>
          </div>

          {/* 5 Classification Category Buttons */}
          <div>
            <div className="text-xs font-black text-slate-600 uppercase tracking-wider mb-3 text-center">
              Hãy chọn dạng hành vi chính xác:
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {CATEGORIES.map((cat) => {
                const isSelected = selectedCat === cat.id;
                const isActualCorrect = currentItem.category === cat.id;

                let btnStyle = 'border-slate-200 hover:border-orange-300 hover:bg-orange-50/50 bg-white text-slate-800';

                if (hasAnswered) {
                  if (isActualCorrect) {
                    btnStyle = 'border-emerald-500 bg-emerald-500 text-white ring-2 ring-emerald-300 shadow-md font-bold';
                  } else if (isSelected && !isActualCorrect) {
                    btnStyle = 'border-rose-500 bg-rose-500 text-white ring-2 ring-rose-300 shadow-md font-bold';
                  } else {
                    btnStyle = 'border-slate-200 bg-slate-50 opacity-40 text-slate-400';
                  }
                }

                return (
                  <button
                    key={cat.id}
                    disabled={hasAnswered}
                    onClick={() => handleSelectCategory(cat.id)}
                    className={`p-4 rounded-2xl border text-left font-semibold text-xs sm:text-sm transition-all flex items-center justify-between gap-3 shadow-xs ${btnStyle}`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{cat.emoji}</span>
                      <span>{cat.name}</span>
                    </div>
                    {hasAnswered && isActualCorrect && (
                      <CheckCircle2 className="w-5 h-5 text-white shrink-0" />
                    )}
                    {hasAnswered && isSelected && !isActualCorrect && (
                      <XCircle className="w-5 h-5 text-white shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Feedback section */}
          {hasAnswered && (
            <div className={`p-5 rounded-2xl border animate-fadeIn space-y-3 ${
              isCorrectAnswer 
                ? 'bg-emerald-50 border-emerald-200 text-emerald-950' 
                : 'bg-amber-50 border-amber-200 text-amber-950'
            }`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 font-bold text-sm">
                  {isCorrectAnswer ? (
                    <>
                      <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                      <span>Nhận diện chuẩn xác! (+20 Điểm{streak >= 3 ? ' + Combo Thưởng' : ''})</span>
                    </>
                  ) : (
                    <>
                      <ShieldAlert className="w-5 h-5 text-amber-600" />
                      <span>Phân tích: Đây là <strong>{currentItem.categoryName}</strong></span>
                    </>
                  )}
                </div>
                <span className={`text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full ${
                  currentItem.severity === 'safe' 
                    ? 'bg-emerald-100 text-emerald-800' 
                    : 'bg-red-100 text-red-800'
                }`}>
                  {currentItem.severity === 'safe' ? 'Lành mạnh' : 'Nguy cơ bạo lực'}
                </span>
              </div>

              <p className="text-xs sm:text-sm leading-relaxed">
                {currentItem.explanation}
              </p>

              <div className="pt-2 border-t border-black/10 text-xs font-semibold text-slate-700">
                🛡️ Hướng xử lý: <span className="font-normal text-slate-600">{currentItem.solution}</span>
              </div>
            </div>
          )}

          {/* Next Button */}
          {hasAnswered && (
            <div className="pt-2 flex justify-end">
              <button
                onClick={handleNext}
                className="flex items-center gap-2 bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white font-extrabold px-6 py-3 rounded-2xl shadow-lg transition transform hover:-translate-y-0.5 text-sm"
              >
                <span>{currentIndex < items.length - 1 ? 'Hành Vi Kế Tiếp' : 'Tổng Kết Điểm Radar'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

        </div>

      </div>

    </div>
  );
};
