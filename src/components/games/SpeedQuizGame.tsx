import React, { useState, useEffect } from 'react';
import { StudentProfile, QuizQuestion } from '../../types';
import { QUIZ_QUESTIONS } from '../../data/quizQuestions';
import { sounds } from '../../utils/audio';
import confetti from 'canvas-confetti';
import { 
  ArrowLeft, 
  Timer, 
  Flame, 
  Sparkles, 
  CheckCircle2, 
  XCircle, 
  ArrowRight, 
  HelpCircle, 
  Lightbulb, 
  SplitSquareVertical,
  Award
} from 'lucide-react';

interface SpeedQuizGameProps {
  profile: StudentProfile;
  onFinishGame: (gameType: 'quiz', score: number, maxScore: number, xpEarned: number) => void;
  onBackToHub: () => void;
}

export const SpeedQuizGame: React.FC<SpeedQuizGameProps> = ({
  profile,
  onFinishGame,
  onBackToHub
}) => {
  // Questions pool
  const questions = QUIZ_QUESTIONS;
  const totalQuestions = Math.min(8, questions.length);
  const activeQuestions = questions.slice(0, totalQuestions);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [hasAnswered, setHasAnswered] = useState(false);
  const [timeLeft, setTimeLeft] = useState(20);
  const [timerActive, setTimerActive] = useState(true);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [eliminatedOptions, setEliminatedOptions] = useState<number[]>([]);
  const [hasUsed5050, setHasUsed5050] = useState(false);
  const [showTip, setShowTip] = useState(false);

  const currentQ = activeQuestions[currentIndex];
  const maxPossibleScore = totalQuestions * 25;

  // Countdown timer loop
  useEffect(() => {
    if (!timerActive || hasAnswered) return;

    if (timeLeft <= 0) {
      // Time up
      handleSelectOption(-1);
      return;
    }

    const interval = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [timeLeft, timerActive, hasAnswered]);

  const handleSelectOption = (index: number) => {
    if (hasAnswered) return;
    setSelectedOption(index);
    setHasAnswered(true);
    setTimerActive(false);

    const isCorrect = index === currentQ.correctIndex;

    if (isCorrect) {
      sounds.playCorrect();
      const newCombo = combo + 1;
      setCombo(newCombo);
      if (newCombo > maxCombo) setMaxCombo(newCombo);

      // Speed bonus
      const speedBonus = timeLeft > 10 ? 5 : 0;
      const comboBonus = newCombo >= 3 ? 5 : 0;
      const points = 20 + speedBonus + comboBonus;
      setScore(prev => prev + points);

      if (newCombo >= 3) {
        confetti({
          particleCount: 35,
          spread: 60,
          origin: { y: 0.6 }
        });
      }
    } else {
      sounds.playWrong();
      setCombo(0);
      // Small encouragement
      setScore(prev => Math.max(0, prev + 3));
    }
  };

  // 50:50 Lifeline
  const handleUse5050 = () => {
    if (hasUsed5050 || hasAnswered) return;
    sounds.playClick();
    setHasUsed5050(true);

    const wrongIndices = currentQ.options
      .map((_, i) => i)
      .filter(i => i !== currentQ.correctIndex);
    
    // Pick 2 wrong indices to eliminate
    const toEliminate = wrongIndices.slice(0, 2);
    setEliminatedOptions(toEliminate);
  };

  const handleNext = () => {
    sounds.playClick();
    if (currentIndex < activeQuestions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedOption(null);
      setHasAnswered(false);
      setTimeLeft(20);
      setTimerActive(true);
      setEliminatedOptions([]);
      setShowTip(false);
    } else {
      sounds.playFanfare();
      const finalScore = score;
      const xpEarned = Math.round((finalScore / (maxPossibleScore + 40)) * 200) + 40;
      onFinishGame('quiz', finalScore, maxPossibleScore, xpEarned);
    }
  };

  const isCorrect = selectedOption === currentQ.correctIndex;

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-16">
      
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
          {combo >= 2 && (
            <span className="bg-gradient-to-r from-red-500 to-orange-500 text-white px-3 py-1 rounded-full flex items-center gap-1 animate-pulse">
              <Flame className="w-3.5 h-3.5 fill-current" />
              <span>Combo x{combo}</span>
            </span>
          )}
          <span className="bg-rose-100 text-rose-800 px-3 py-1 rounded-full">
            Câu {currentIndex + 1} / {totalQuestions}
          </span>
          <span className="bg-orange-500 text-white px-3 py-1 rounded-full shadow-xs">
            {score} XP
          </span>
        </div>
      </div>

      {/* Main Quiz Card */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
        
        {/* Header with Timer Bar */}
        <div className="bg-gradient-to-r from-rose-500 via-rose-600 to-red-600 p-6 text-white relative">
          <div className="flex items-center justify-between mb-3 text-xs">
            <span className="bg-white/20 px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider">
              {currentQ.category}
            </span>

            {/* Timer countdown badge */}
            <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full font-black text-xs ${
              timeLeft <= 5 ? 'bg-red-950 text-red-300 animate-ping' : 'bg-white/20 text-white'
            }`}>
              <Timer className="w-4 h-4" />
              <span>{timeLeft}s</span>
            </div>
          </div>

          <h2 className="text-lg sm:text-xl font-extrabold font-display leading-snug">
            {currentQ.question}
          </h2>

          {/* Linear Timer Bar */}
          <div className="w-full bg-black/20 h-1.5 rounded-full mt-4 overflow-hidden">
            <div 
              className={`h-full transition-all duration-1000 ${
                timeLeft <= 5 ? 'bg-amber-300' : 'bg-white'
              }`}
              style={{ width: `${(timeLeft / 20) * 100}%` }}
            />
          </div>
        </div>

        {/* Action / Power-up row */}
        {!hasAnswered && (
          <div className="px-6 py-3 bg-slate-50 border-b border-slate-100 flex items-center justify-between text-xs">
            <span className="text-slate-500 font-medium">Trợ giúp học sinh:</span>
            <div className="flex items-center gap-2">
              <button
                onClick={handleUse5050}
                disabled={hasUsed5050}
                className={`flex items-center gap-1 px-3 py-1 rounded-xl font-bold transition ${
                  hasUsed5050 
                    ? 'bg-slate-200 text-slate-400 cursor-not-allowed' 
                    : 'bg-orange-100 text-orange-700 hover:bg-orange-200'
                }`}
              >
                <SplitSquareVertical className="w-3.5 h-3.5" />
                <span>50:50 (Loại 2 đáp án)</span>
              </button>
              <button
                onClick={() => setShowTip(!showTip)}
                className="flex items-center gap-1 px-3 py-1 rounded-xl font-bold bg-amber-100 text-amber-800 hover:bg-amber-200 transition"
              >
                <Lightbulb className="w-3.5 h-3.5" />
                <span>Gợi ý</span>
              </button>
            </div>
          </div>
        )}

        {/* Tip Box */}
        {showTip && !hasAnswered && (
          <div className="mx-6 mt-4 p-3 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
            <Lightbulb className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold">Gợi ý từ Thầy Cô: </span>
              <span>{currentQ.tip}</span>
            </div>
          </div>
        )}

        {/* Options List */}
        <div className="p-6 sm:p-8 space-y-3">
          {currentQ.options.map((optionText, idx) => {
            const isEliminated = eliminatedOptions.includes(idx);
            const isSelected = selectedOption === idx;
            const isActualCorrect = idx === currentQ.correctIndex;

            if (isEliminated && !hasAnswered) {
              return (
                <div key={idx} className="p-4 rounded-2xl border border-dashed border-slate-200 bg-slate-50 text-slate-400 text-xs line-through opacity-40">
                  {String.fromCharCode(65 + idx)}. {optionText}
                </div>
              );
            }

            let btnClass = 'border-slate-200 hover:border-rose-300 hover:bg-rose-50/40 bg-white text-slate-800';

            if (hasAnswered) {
              if (isActualCorrect) {
                btnClass = 'border-emerald-500 bg-emerald-50 text-emerald-900 ring-2 ring-emerald-400 font-bold';
              } else if (isSelected && !isActualCorrect) {
                btnClass = 'border-rose-500 bg-rose-50 text-rose-900 ring-2 ring-rose-400 font-bold';
              } else {
                btnClass = 'border-slate-200 bg-slate-50 opacity-50 text-slate-400';
              }
            }

            return (
              <button
                key={idx}
                disabled={hasAnswered}
                onClick={() => handleSelectOption(idx)}
                className={`w-full p-4 sm:p-5 rounded-2xl border text-left transition-all flex items-start gap-3.5 shadow-xs ${btnClass}`}
              >
                <div className={`w-7 h-7 rounded-xl flex items-center justify-center text-xs font-black shrink-0 ${
                  hasAnswered && isActualCorrect
                    ? 'bg-emerald-600 text-white'
                    : hasAnswered && isSelected && !isActualCorrect
                    ? 'bg-rose-600 text-white'
                    : 'bg-slate-100 text-slate-700'
                }`}>
                  {String.fromCharCode(65 + idx)}
                </div>
                <div className="text-xs sm:text-sm font-semibold leading-relaxed flex-1">
                  {optionText}
                </div>
                {hasAnswered && isActualCorrect && (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                )}
                {hasAnswered && isSelected && !isActualCorrect && (
                  <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                )}
              </button>
            );
          })}

          {/* Feedback section */}
          {hasAnswered && (
            <div className={`mt-6 p-5 rounded-2xl border animate-fadeIn space-y-3 ${
              isCorrect ? 'bg-emerald-50 border-emerald-200 text-emerald-950' : 'bg-amber-50 border-amber-200 text-amber-950'
            }`}>
              <div className="flex items-center gap-2 font-bold text-sm">
                {isCorrect ? (
                  <>
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    <span>Chính xác hoàn toàn! (+20 XP{timeLeft > 10 ? ' + Thưởng Tốc Độ' : ''}{combo >= 3 ? ' + Combo' : ''})</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-5 h-5 text-rose-600" />
                    <span>Chưa chính xác. Đáp án đúng là {String.fromCharCode(65 + currentQ.correctIndex)}</span>
                  </>
                )}
              </div>

              <p className="text-xs sm:text-sm leading-relaxed">
                {currentQ.explanation}
              </p>

              <div className="pt-2 border-t border-black/10 text-xs font-semibold text-slate-700">
                💡 Bài học bỏ túi: <span className="font-normal">{currentQ.tip}</span>
              </div>
            </div>
          )}

          {/* Next Button */}
          {hasAnswered && (
            <div className="pt-4 flex justify-end">
              <button
                onClick={handleNext}
                className="flex items-center gap-2 bg-gradient-to-r from-rose-500 to-red-600 hover:from-rose-600 hover:to-red-700 text-white font-extrabold px-6 py-3 rounded-2xl shadow-lg transition transform hover:-translate-y-0.5 text-sm"
              >
                <span>{currentIndex < activeQuestions.length - 1 ? 'Câu Hỏi Tiếp Theo' : 'Xem Kết Quả Quiz'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
