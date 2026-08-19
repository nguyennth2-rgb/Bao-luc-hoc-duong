import React, { useState } from 'react';
import { StudentProfile, BystanderChallenge } from '../../types';
import { BYSTANDER_CHALLENGES } from '../../data/bystanderScenarios';
import { sounds } from '../../utils/audio';
import confetti from 'canvas-confetti';
import { 
  ArrowLeft, 
  ShieldCheck, 
  Sparkles, 
  CheckCircle2, 
  XCircle, 
  ArrowRight, 
  Star, 
  Info,
  HelpCircle,
  Award
} from 'lucide-react';

interface BystanderGameProps {
  profile: StudentProfile;
  onFinishGame: (gameType: 'bystander', score: number, maxScore: number, xpEarned: number) => void;
  onBackToHub: () => void;
}

export const BystanderGame: React.FC<BystanderGameProps> = ({
  profile,
  onFinishGame,
  onBackToHub
}) => {
  const challenges = BYSTANDER_CHALLENGES;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [hasAnswered, setHasAnswered] = useState(false);
  const [score, setScore] = useState(0);

  const currentChallenge = challenges[currentIndex];
  const maxPossibleScore = challenges.length * 60;

  const handleSelect = (optionId: string, isOptimal: boolean, rating: number) => {
    if (hasAnswered) return;
    setSelectedOptionId(optionId);
    setHasAnswered(true);

    if (isOptimal) {
      sounds.playCorrect();
      setScore(prev => prev + 60);
      confetti({
        particleCount: 40,
        spread: 60,
        origin: { y: 0.6 }
      });
    } else {
      sounds.playWrong();
      setScore(prev => prev + (rating * 6));
    }
  };

  const handleNext = () => {
    sounds.playClick();
    if (currentIndex < challenges.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedOptionId(null);
      setHasAnswered(false);
    } else {
      sounds.playFanfare();
      const finalScore = score;
      const xpEarned = Math.round((finalScore / maxPossibleScore) * 250) + 50;
      onFinishGame('bystander', finalScore, maxPossibleScore, xpEarned);
    }
  };

  const selectedOpt = currentChallenge.options.find(o => o.id === selectedOptionId);

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-16">
      
      {/* Top Bar */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBackToHub}
          className="flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-orange-600 bg-white px-3.5 py-2 rounded-2xl border border-slate-200 shadow-xs transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Về Hub Game</span>
        </button>

        <div className="flex items-center gap-2.5 text-xs font-bold">
          <span className="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full">
            Quy tắc 4D: {currentIndex + 1} / {challenges.length}
          </span>
          <span className="bg-orange-500 text-white px-3 py-1 rounded-full shadow-xs">
            {score} Điểm
          </span>
        </div>
      </div>

      {/* Main Card */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 p-6 text-white">
          <div className="flex items-center justify-between gap-2 text-xs mb-2">
            <span className="bg-white/20 px-3 py-1 rounded-full font-bold uppercase tracking-wider">
              Mô hình 4D FPT: {currentChallenge.ruleNameVi}
            </span>
            <span className="bg-amber-400 text-slate-900 font-extrabold px-2.5 py-0.5 rounded-md text-[11px]">
              +60 XP / Thử thách
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold font-display">
            {currentChallenge.title}
          </h2>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          
          {/* Situation Context */}
          <div className="p-5 rounded-2xl bg-indigo-50/70 border border-indigo-100 space-y-2">
            <div className="text-xs font-black text-indigo-700 uppercase tracking-wider flex items-center gap-1.5">
              <Info className="w-4 h-4 text-indigo-600" />
              <span>Bối cảnh diễn ra:</span>
            </div>
            <p className="text-sm sm:text-base text-slate-800 leading-relaxed font-medium">
              "{currentChallenge.context}"
            </p>
          </div>

          {/* Question */}
          <div>
            <h3 className="text-sm sm:text-base font-extrabold text-slate-900 mb-4 flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-indigo-600" />
              <span>{currentChallenge.question}</span>
            </h3>

            {/* Options */}
            <div className="space-y-3">
              {currentChallenge.options.map((option, idx) => {
                const isSelected = selectedOptionId === option.id;
                let btnStyle = 'border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/40 bg-white text-slate-800';

                if (hasAnswered) {
                  if (option.isOptimal) {
                    btnStyle = 'border-emerald-500 bg-emerald-50 text-emerald-950 ring-2 ring-emerald-400 font-bold';
                  } else if (isSelected && !option.isOptimal) {
                    btnStyle = 'border-rose-500 bg-rose-50 text-rose-950 ring-2 ring-rose-400 font-bold';
                  } else {
                    btnStyle = 'border-slate-200 bg-slate-50 opacity-50 text-slate-400';
                  }
                }

                return (
                  <button
                    key={option.id}
                    disabled={hasAnswered}
                    onClick={() => handleSelect(option.id, option.isOptimal, option.safetyRating)}
                    className={`w-full p-4 sm:p-5 rounded-2xl border text-left transition-all flex items-start gap-3.5 shadow-xs ${btnStyle}`}
                  >
                    <div className={`w-7 h-7 rounded-xl flex items-center justify-center text-xs font-black shrink-0 ${
                      hasAnswered && option.isOptimal
                        ? 'bg-emerald-600 text-white'
                        : hasAnswered && isSelected && !option.isOptimal
                        ? 'bg-rose-600 text-white'
                        : 'bg-slate-100 text-slate-700'
                    }`}>
                      {String.fromCharCode(65 + idx)}
                    </div>
                    <div className="text-xs sm:text-sm font-semibold leading-relaxed flex-1">
                      {option.action}
                    </div>
                    {hasAnswered && option.isOptimal && (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    )}
                    {hasAnswered && isSelected && !option.isOptimal && (
                      <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Feedback */}
          {hasAnswered && selectedOpt && (
            <div className={`p-5 rounded-2xl border animate-fadeIn space-y-3 ${
              selectedOpt.isOptimal ? 'bg-emerald-50 border-emerald-200 text-emerald-950' : 'bg-amber-50 border-amber-200 text-amber-950'
            }`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 font-bold text-sm">
                  {selectedOpt.isOptimal ? (
                    <>
                      <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                      <span>Xử lý chuẩn Người Can Thiệp Thông Thái! (+60 XP)</span>
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="w-5 h-5 text-amber-600" />
                      <span>Gợi ý điều chỉnh an toàn</span>
                    </>
                  )}
                </div>

                {/* Safety Rating Stars */}
                <div className="flex items-center gap-1">
                  <span className="text-[11px] font-bold text-slate-600">Độ an toàn:</span>
                  <div className="flex text-amber-400">
                    {[1, 2, 3, 4, 5].map(star => (
                      <Star
                        key={star}
                        className={`w-3.5 h-3.5 ${star <= selectedOpt.safetyRating ? 'fill-current' : 'text-slate-300'}`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <p className="text-xs sm:text-sm leading-relaxed">
                {selectedOpt.feedback}
              </p>
            </div>
          )}

          {/* Next Button */}
          {hasAnswered && (
            <div className="pt-4 flex justify-end">
              <button
                onClick={handleNext}
                className="flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-extrabold px-6 py-3 rounded-2xl shadow-lg transition transform hover:-translate-y-0.5 text-sm"
              >
                <span>{currentIndex < challenges.length - 1 ? 'Thử Thách 4D Tiếp Theo' : 'Xem Tổng Kết Danh Hiệu'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

        </div>

      </div>

    </div>
  );
};
