import React from 'react';
import { StudentProfile, GameType, Badge } from '../types';
import { BADGES_DATA } from '../data/badges';
import { sounds } from '../utils/audio';
import { 
  Trophy, 
  Sparkles, 
  Award, 
  RotateCcw, 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck 
} from 'lucide-react';

interface GameResultModalProps {
  gameType: GameType;
  score: number;
  maxScore: number;
  xpEarned: number;
  newBadgeUnlocked: Badge | null;
  profile: StudentProfile;
  onReplay: () => void;
  onGoToHub: () => void;
  onOpenCertificate: () => void;
}

export const GameResultModal: React.FC<GameResultModalProps> = ({
  gameType,
  score,
  maxScore,
  xpEarned,
  newBadgeUnlocked,
  profile,
  onReplay,
  onGoToHub,
  onOpenCertificate
}) => {
  const percentage = Math.min(100, Math.round((score / maxScore) * 100));

  const gameTitles: Record<GameType, string> = {
    scenario: 'Thử Thách Tình Huống Thực Tế',
    radar: 'Radar Nhận Diện Hành Vi Bạo Lực',
    quiz: 'Đấu Trí Nhanh FPT Quiz',
    matching: 'Ghép Đôi Kỹ Năng & Giải Pháp',
    bystander: 'Sứ Giả Hòa Bình FPT (4D Rule)'
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-orange-200 text-center space-y-6 animate-scaleUp">
        
        {/* Top Trophy Graphic */}
        <div className="relative mx-auto w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-gradient-to-tr from-amber-400 via-orange-400 to-amber-300 p-1 shadow-xl flex items-center justify-center animate-bounce">
          <div className="w-full h-full bg-white rounded-[22px] flex items-center justify-center text-5xl shadow-inner">
            🏆
          </div>
        </div>

        <div>
          <span className="text-xs font-black uppercase tracking-widest text-orange-600 bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
            {gameTitles[gameType]}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display mt-2">
            {percentage >= 80 ? 'Xuất Sắc Hoàn Thành!' : 'Hoàn Thành Thử Thách!'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Bạn đã thể hiện sự thấu cảm và bản lĩnh vững vàng của học sinh FPT School!
          </p>
        </div>

        {/* Score & XP Cards */}
        <div className="grid grid-cols-2 gap-3">
          <div className="p-4 rounded-2xl bg-orange-50/80 border border-orange-100">
            <div className="text-xs font-semibold text-slate-600">Điểm Đạt Được</div>
            <div className="text-2xl font-black text-orange-600 font-display mt-0.5">
              {score} <span className="text-xs font-bold text-slate-400">/ {maxScore}</span>
            </div>
            <div className="text-[11px] font-bold text-emerald-600 mt-0.5">Độ chính xác: {percentage}%</div>
          </div>

          <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-100">
            <div className="text-xs font-semibold text-slate-600">Kinh Nghiệm Tích Lũy</div>
            <div className="text-2xl font-black text-amber-600 font-display mt-0.5">
              +{xpEarned} <span className="text-xs font-bold text-slate-400">XP</span>
            </div>
            <div className="text-[11px] font-bold text-orange-600 mt-0.5">Tổng: {profile.totalXP} XP</div>
          </div>
        </div>

        {/* Newly Unlocked Badge Popup (If any) */}
        {newBadgeUnlocked && (
          <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-100 via-orange-100 to-amber-100 border border-orange-300 text-left flex items-center gap-3 animate-pulse">
            <span className="text-4xl p-2 rounded-xl bg-white shadow-xs">{newBadgeUnlocked.icon}</span>
            <div>
              <div className="text-[10px] font-black uppercase text-orange-800 tracking-wider">Huy hiệu mới mở khóa!</div>
              <div className="font-extrabold text-sm text-slate-900">{newBadgeUnlocked.title}</div>
              <div className="text-xs text-slate-600">{newBadgeUnlocked.description}</div>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="space-y-2.5 pt-2">
          <button
            onClick={() => {
              sounds.playClick();
              onGoToHub();
            }}
            className="w-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold py-3.5 px-6 rounded-2xl shadow-lg transition transform hover:-translate-y-0.5 text-sm flex items-center justify-center gap-2"
          >
            <span>Tiếp Tục Đấu Trường Game</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => {
                sounds.playClick();
                onReplay();
              }}
              className="py-2.5 px-4 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-bold text-slate-700 flex items-center justify-center gap-1.5 transition"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Chơi Lại Game Này</span>
            </button>

            <button
              onClick={() => {
                sounds.playClick();
                onOpenCertificate();
              }}
              className="py-2.5 px-4 rounded-xl bg-orange-50 hover:bg-orange-100 text-orange-700 border border-orange-200 text-xs font-bold flex items-center justify-center gap-1.5 transition"
            >
              <Award className="w-3.5 h-3.5" />
              <span>Xem Chứng Nhận</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
