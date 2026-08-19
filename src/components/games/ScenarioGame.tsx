import React, { useState } from 'react';
import { StudentProfile, ScenarioItem, ScenarioChoice } from '../../types';
import { SCENARIOS_DATA } from '../../data/scenarios';
import { sounds } from '../../utils/audio';
import confetti from 'canvas-confetti';
import { 
  ArrowLeft, 
  HelpCircle, 
  Sparkles, 
  CheckCircle2, 
  XCircle, 
  ArrowRight, 
  RotateCcw, 
  ShieldCheck, 
  MapPin,
  HeartHandshake
} from 'lucide-react';

interface ScenarioGameProps {
  profile: StudentProfile;
  onFinishGame: (gameType: 'scenario', score: number, maxScore: number, xpEarned: number) => void;
  onBackToHub: () => void;
}

export const ScenarioGame: React.FC<ScenarioGameProps> = ({
  profile,
  onFinishGame,
  onBackToHub
}) => {
  // Filter scenarios for the current grade
  const scenarios = SCENARIOS_DATA.filter(sc => sc.grades.includes(profile.grade));
  const activeScenarios = scenarios.length > 0 ? scenarios : SCENARIOS_DATA.slice(0, 2);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedChoiceId, setSelectedChoiceId] = useState<string | null>(null);
  const [hasAnswered, setHasAnswered] = useState(false);
  const [totalScore, setTotalScore] = useState(0);
  const [answeredHistory, setAnsweredHistory] = useState<{ [id: string]: ScenarioChoice }>({});

  const currentScenario = activeScenarios[currentIndex];
  const maxPossibleScore = activeScenarios.length * 100;

  const handleSelectChoice = (choice: ScenarioChoice) => {
    if (hasAnswered) return;
    setSelectedChoiceId(choice.id);
    setHasAnswered(true);

    const isCorrect = choice.isCorrect;
    if (isCorrect) {
      sounds.playCorrect();
      confetti({
        particleCount: 40,
        spread: 60,
        origin: { y: 0.7 }
      });
    } else {
      sounds.playWrong();
    }

    setTotalScore(prev => prev + choice.score);
    setAnsweredHistory(prev => ({
      ...prev,
      [currentScenario.id]: choice
    }));
  };

  const handleNext = () => {
    sounds.playClick();
    if (currentIndex < activeScenarios.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedChoiceId(null);
      setHasAnswered(false);
    } else {
      // Finished all scenarios
      sounds.playFanfare();
      const finalScore = totalScore;
      const xpEarned = Math.round((finalScore / maxPossibleScore) * 120) + 30;
      onFinishGame('scenario', finalScore, maxPossibleScore, xpEarned);
    }
  };

  const selectedChoice = currentScenario.choices.find(c => c.id === selectedChoiceId);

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

        <div className="flex items-center gap-3 text-xs font-bold">
          <span className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full">
            Tình huống {currentIndex + 1} / {activeScenarios.length}
          </span>
          <span className="bg-orange-500 text-white px-3 py-1 rounded-full shadow-xs">
            Điểm: {totalScore} XP
          </span>
        </div>
      </div>

      {/* Main Scenario Card */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
        
        {/* Scenario Header with Location & Tags */}
        <div className="bg-gradient-to-r from-orange-500 to-amber-500 p-6 text-white">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-orange-100 mb-2">
            <span className="flex items-center gap-1 bg-white/20 px-2.5 py-1 rounded-lg backdrop-blur-xs font-semibold">
              <MapPin className="w-3.5 h-3.5" />
              <span>{currentScenario.location}</span>
            </span>
            <div className="flex gap-1.5">
              {currentScenario.tags.map((t, idx) => (
                <span key={idx} className="bg-white/20 px-2 py-0.5 rounded-md text-[11px] font-bold">
                  {t}
                </span>
              ))}
            </div>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold font-display">
            {currentScenario.title}
          </h2>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          
          {/* Story Narrative Box */}
          <div className="flex items-start gap-4 p-5 rounded-2xl bg-orange-50/70 border border-orange-100">
            <div className="w-12 h-12 rounded-2xl bg-white text-3xl shadow-sm flex items-center justify-center shrink-0 border border-orange-200">
              {currentScenario.characterAvatar}
            </div>
            <div>
              <div className="text-xs font-black text-orange-700 uppercase tracking-wider mb-1">
                Nhân vật: {currentScenario.character}
              </div>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-medium">
                "{currentScenario.story}"
              </p>
            </div>
          </div>

          {/* Prompt Question */}
          <div>
            <h3 className="text-sm sm:text-base font-extrabold text-slate-900 mb-4 flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-orange-500" />
              <span>Nếu là bạn trong tình huống này, bạn sẽ chọn cách xử lý nào?</span>
            </h3>

            {/* Decision Choices */}
            <div className="space-y-3">
              {currentScenario.choices.map((choice, index) => {
                const isSelected = selectedChoiceId === choice.id;
                let cardStyle = 'border-slate-200 hover:border-orange-300 hover:bg-orange-50/40 bg-white';

                if (hasAnswered) {
                  if (choice.isCorrect) {
                    cardStyle = 'border-emerald-500 bg-emerald-50/80 ring-2 ring-emerald-400 text-emerald-900';
                  } else if (isSelected && !choice.isCorrect) {
                    cardStyle = 'border-rose-500 bg-rose-50/80 ring-2 ring-rose-400 text-rose-900';
                  } else {
                    cardStyle = 'border-slate-200 bg-slate-50 opacity-60';
                  }
                }

                return (
                  <button
                    key={choice.id}
                    disabled={hasAnswered}
                    onClick={() => handleSelectChoice(choice)}
                    className={`w-full p-4 sm:p-5 rounded-2xl border text-left transition-all flex items-start gap-3.5 shadow-xs ${cardStyle}`}
                  >
                    <div className={`w-7 h-7 rounded-xl flex items-center justify-center text-xs font-black shrink-0 ${
                      hasAnswered && choice.isCorrect
                        ? 'bg-emerald-600 text-white'
                        : hasAnswered && isSelected && !choice.isCorrect
                        ? 'bg-rose-600 text-white'
                        : 'bg-slate-100 text-slate-700'
                    }`}>
                      {String.fromCharCode(65 + index)}
                    </div>
                    <div className="text-xs sm:text-sm font-semibold leading-relaxed flex-1">
                      {choice.text}
                    </div>
                    {hasAnswered && choice.isCorrect && (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    )}
                    {hasAnswered && isSelected && !choice.isCorrect && (
                      <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Feedback Section (Shown after answering) */}
          {hasAnswered && selectedChoice && (
            <div className={`p-5 rounded-2xl border animate-fadeIn space-y-3 ${
              selectedChoice.isCorrect 
                ? 'bg-emerald-50 border-emerald-200 text-emerald-950' 
                : 'bg-amber-50 border-amber-200 text-amber-950'
            }`}>
              <div className="flex items-center gap-2 font-bold text-sm">
                {selectedChoice.isCorrect ? (
                  <>
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    <span>Lựa chọn xuất sắc! (+{selectedChoice.score} Điểm)</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-5 h-5 text-amber-600" />
                    <span>Góc nhìn sư phạm FPT (+{selectedChoice.score} Điểm)</span>
                  </>
                )}
              </div>

              <p className="text-xs sm:text-sm leading-relaxed">
                {selectedChoice.feedback}
              </p>

              <div className="pt-2 border-t border-black/10 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-1.5 font-semibold text-slate-700">
                  <HeartHandshake className="w-4 h-4 text-orange-600" />
                  <span>Giá trị FPT: <strong>{selectedChoice.fptValue}</strong></span>
                </div>
                <div className="italic text-slate-600">
                  💡 Lời khuyên: {selectedChoice.advice}
                </div>
              </div>
            </div>
          )}

          {/* Next Button */}
          {hasAnswered && (
            <div className="pt-4 flex justify-end">
              <button
                onClick={handleNext}
                className="flex items-center gap-2 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold px-6 py-3 rounded-2xl shadow-lg transition transform hover:-translate-y-0.5 text-sm"
              >
                <span>{currentIndex < activeScenarios.length - 1 ? 'Tình Huống Kế Tiếp' : 'Xem Kết Quả Tổng Kết'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

        </div>

      </div>

    </div>
  );
};
