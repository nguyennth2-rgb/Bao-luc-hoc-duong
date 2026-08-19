import React from 'react';
import { StudentProfile, AppView, GradeLevel } from '../types';
import { GRADES_DATA, AVATAR_OPTIONS } from '../data/grades';
import { sounds } from '../utils/audio';
import { 
  Gamepad2, 
  Sparkles, 
  Trophy, 
  ArrowRight, 
  ShieldAlert, 
  CheckCircle2, 
  Flame, 
  Award, 
  Play, 
  RefreshCw,
  HelpCircle,
  Zap,
  BookmarkCheck,
  UserPlus
} from 'lucide-react';

interface GameHubProps {
  profile: StudentProfile | null;
  setCurrentView: (view: AppView) => void;
  onOpenProfile: (targetGame?: AppView) => void;
  onOpenCertificate: () => void;
  onSelectGrade?: (grade: GradeLevel) => void;
}

export const GameHub: React.FC<GameHubProps> = ({
  profile,
  setCurrentView,
  onOpenProfile,
  onOpenCertificate,
  onSelectGrade
}) => {
  const currentGrade = profile?.grade || 'grade-6';
  const gradeInfo = GRADES_DATA[currentGrade];
  const avatarInfo = profile ? AVATAR_OPTIONS.find(a => a.id === profile.avatarId) : null;

  const games = [
    {
      id: 'scenario',
      view: 'play-scenario' as AppView,
      title: 'Thử Thách Tình Huống Thực Tế',
      category: 'Tình Huống Nhập Vai',
      desc: 'Đóng vai nhân vật trong các câu chuyện học đường THCS thực tế, lựa chọn cách ứng xử thông thái và bảo vệ bản thân an toàn.',
      emoji: '🎭',
      color: 'from-amber-500 to-orange-500',
      bgLight: 'bg-amber-50',
      borderColor: 'border-amber-200',
      xpReward: 100,
      bestScore: profile?.gameScores?.scenario || 0,
      badgeHint: 'Mở khóa huy hiệu Trái Tim Thấu Cảm',
      tag: 'Phù hợp Khối ' + gradeInfo.shortName
    },
    {
      id: 'radar',
      view: 'play-radar' as AppView,
      title: 'Radar Nhận Diện Hành Vi Bạo Lực',
      category: 'Phân Loại & Đánh Giá',
      desc: 'Quét và phân loại thần tốc: đâu là trêu đùa vô tư, đâu là bạo lực thể chất, bạo lực ngôn từ, bạo lực tinh thần hay bạo lực mạng.',
      emoji: '🎯',
      color: 'from-sky-500 to-blue-600',
      bgLight: 'bg-sky-50',
      borderColor: 'border-sky-200',
      xpReward: 150,
      bestScore: profile?.gameScores?.radar || 0,
      badgeHint: 'Mở khóa huy hiệu Mắt Thần Nhận Diện',
      tag: 'Phân loại 5 cấp độ'
    },
    {
      id: 'quiz',
      view: 'play-quiz' as AppView,
      title: 'Đấu Trí Nhanh FPT Quiz',
      category: 'Tốc Độ & Kiến Thức',
      desc: 'Thử thách 10 câu hỏi tốc độ với đồng hồ đếm ngược, chuỗi combo điểm thưởng và trang bị kiến thức cứu trợ khẩn cấp 111.',
      emoji: '⚡',
      color: 'from-rose-500 to-red-600',
      bgLight: 'bg-rose-50',
      borderColor: 'border-rose-200',
      xpReward: 200,
      bestScore: profile?.gameScores?.quiz || 0,
      badgeHint: 'Mở khóa huy hiệu Thần Tốc Trí Tuệ',
      tag: 'Đồng hồ đếm ngược'
    },
    {
      id: 'matching',
      view: 'play-matching' as AppView,
      title: 'Ghép Đôi Kỹ Năng & Giải Pháp An Toàn',
      category: 'Ghép Nối Logic',
      desc: 'Nối từng tình huống nguy cơ (bị bắt nạt mạng, tống tiền, bôi nhọ, cô lập) với giải pháp hành động đúng chuẩn FPT School.',
      emoji: '🧩',
      color: 'from-emerald-500 to-teal-600',
      bgLight: 'bg-emerald-50',
      borderColor: 'border-emerald-200',
      xpReward: 150,
      bestScore: profile?.gameScores?.matching || 0,
      badgeHint: 'Mở khóa huy hiệu Bậc Thầy Kỹ Năng',
      tag: 'Rèn luyện phản xạ'
    },
    {
      id: 'bystander',
      view: 'play-bystander' as AppView,
      title: 'Sứ Giả Hòa Bình FPT (Mô hình 4D)',
      category: 'Can Thiệp An Toàn',
      desc: 'Học cách trở thành Người can thiệp thông thái (Upstander) với 4 nguyên tắc vàng: Trực tiếp, Đánh lạc hướng, Nhờ hỗ trợ, Thăm hỏi sau đó.',
      emoji: '🕊️',
      color: 'from-indigo-500 to-purple-600',
      bgLight: 'bg-indigo-50',
      borderColor: 'border-indigo-200',
      xpReward: 250,
      bestScore: profile?.gameScores?.bystander || 0,
      badgeHint: 'Mở khóa huy hiệu Đại Sứ Hòa Bình',
      tag: 'Kỹ năng nâng cao'
    },
  ];

  const totalPossibleGames = games.length;
  const completedCount = games.filter(g => g.bestScore > 0).length;
  const progressPercent = Math.round((completedCount / totalPossibleGames) * 100);

  const handleLaunchGame = (gameView: AppView) => {
    sounds.playClick();
    if (!profile) {
      onOpenProfile(gameView);
    } else {
      setCurrentView(gameView);
    }
  };

  return (
    <div className="space-y-10 pb-16">
      
      {/* Header Banner customized for Grade & Student */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-orange-500 via-[#F27024] to-amber-500 text-white p-6 sm:p-8 shadow-xl border border-orange-400/40">
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Avatar & Student Name */}
          <div className="flex items-center gap-4 sm:gap-6">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-3xl bg-white/20 backdrop-blur-md p-1 shadow-lg flex items-center justify-center shrink-0">
              <div className="w-full h-full bg-white rounded-2xl flex items-center justify-center text-4xl sm:text-5xl shadow-inner">
                {avatarInfo?.emoji || '🐸'}
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-black uppercase tracking-wider bg-white/20 px-2.5 py-0.5 rounded-full">
                  {gradeInfo.name} {profile ? `• Lớp ${profile.className}` : ''}
                </span>
                <button
                  onClick={() => onOpenProfile()}
                  className="text-xs font-bold text-amber-200 hover:text-white underline cursor-pointer"
                >
                  {profile ? 'Chỉnh sửa hồ sơ' : 'Đăng ký họ tên'}
                </button>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black font-display mt-1">
                {profile ? `Chào bạn, ${profile.name}!` : 'Đấu Trường Game FPT School'}
              </h1>
              <p className="text-orange-100 text-xs sm:text-sm mt-1 max-w-xl font-medium">
                {gradeInfo.mascotGreeting}
              </p>
            </div>
          </div>

          {/* Right Stats & Certificate CTA */}
          <div className="flex flex-wrap items-center gap-3">
            {profile ? (
              <button
                onClick={() => {
                  sounds.playClick();
                  onOpenCertificate();
                }}
                className="flex items-center gap-2 bg-white text-[#F27024] hover:bg-orange-50 font-black px-5 py-3 rounded-2xl shadow-lg transition transform hover:-translate-y-0.5 text-xs sm:text-sm cursor-pointer"
              >
                <Award className="w-4 h-4 text-[#F27024]" />
                <span>Xem Chứng Nhận</span>
              </button>
            ) : (
              <button
                onClick={() => {
                  sounds.playClick();
                  onOpenProfile('game-hub');
                }}
                className="flex items-center gap-2 bg-white text-[#F27024] hover:bg-orange-50 font-black px-5 py-3 rounded-2xl shadow-lg transition transform hover:-translate-y-0.5 text-xs sm:text-sm cursor-pointer"
              >
                <UserPlus className="w-4 h-4 text-[#F27024]" />
                <span>Đăng Nhập Học Sinh</span>
              </button>
            )}

            <button
              onClick={() => {
                sounds.playClick();
                setCurrentView('achievements');
              }}
              className="flex items-center gap-2 bg-orange-700/70 hover:bg-orange-700/90 border border-orange-300/40 text-white font-bold px-4 py-3 rounded-2xl backdrop-blur-sm transition text-xs sm:text-sm cursor-pointer"
            >
              <Trophy className="w-4 h-4 text-amber-300" />
              <span>BXH</span>
            </button>
          </div>

        </div>

        {/* Progress Tracker Strip */}
        <div className="mt-6 pt-6 border-t border-white/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4 text-xs font-bold">
            <span className="flex items-center gap-1.5">
              <span className="text-amber-300">⭐</span> 
              <span>Tổng Điểm: <strong>{profile?.totalXP || 0} XP</strong></span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="text-emerald-300">🎖️</span> 
              <span>Huy Hiệu: <strong>{profile?.unlockedBadgeIds?.length || 0}</strong></span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="text-sky-300">🎮</span> 
              <span>Hoàn Thành: <strong>{completedCount}/{totalPossibleGames}</strong></span>
            </span>
          </div>

          <div className="w-full sm:w-48 bg-white/20 h-2.5 rounded-full overflow-hidden">
            <div 
              className="bg-amber-300 h-full rounded-full transition-all duration-500" 
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

      </div>

      {/* Grade Quick Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="text-xs font-black text-slate-400 uppercase tracking-wider mr-1">Đổi Khối Lớp:</span>
          {(Object.keys(GRADES_DATA) as GradeLevel[]).map(gKey => {
            const g = GRADES_DATA[gKey];
            const isSelected = currentGrade === gKey;
            return (
              <button
                key={gKey}
                onClick={() => {
                  sounds.playClick();
                  if (onSelectGrade) onSelectGrade(gKey);
                }}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-black transition cursor-pointer ${
                  isSelected
                    ? 'bg-[#F27024] text-white shadow-xs scale-105'
                    : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {g.shortName}
              </button>
            );
          })}
        </div>
        <div className="text-xs text-slate-500 font-medium">
          Mỗi game giúp rèn luyện 1 bộ kỹ năng phòng chống bạo lực thực tế
        </div>
      </div>

      {/* 5 GAME CARDS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {games.map((game) => {
          const isPlayed = game.bestScore > 0;

          return (
            <div
              key={game.id}
              className={`rounded-3xl border-2 transition-all duration-300 flex flex-col justify-between overflow-hidden group hover:shadow-xl hover:-translate-y-1 ${
                isPlayed 
                  ? 'bg-white border-orange-200/80 shadow-md' 
                  : 'bg-white border-slate-200 shadow-sm hover:border-[#F27024]'
              }`}
            >
              <div className="p-6 space-y-4">
                
                {/* Top badges */}
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black uppercase tracking-wider text-slate-400">
                    {game.category}
                  </span>
                  <span className="bg-orange-100 text-[#F27024] text-[11px] font-black px-2.5 py-0.5 rounded-full">
                    +{game.xpReward} XP
                  </span>
                </div>

                {/* Game Icon & Title */}
                <div className="flex items-start gap-4">
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shrink-0 bg-gradient-to-tr ${game.color} text-white shadow-md group-hover:scale-110 transition-transform`}>
                    {game.emoji}
                  </div>
                  <div>
                    <h3 className="font-black text-lg text-slate-800 group-hover:text-[#F27024] transition font-display leading-snug">
                      {game.title}
                    </h3>
                    <div className="inline-block mt-1 bg-slate-100 text-slate-600 text-[10px] font-bold px-2 py-0.5 rounded-md">
                      {game.tag}
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                  {game.desc}
                </p>

                {/* Badge Hint */}
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-[11px] font-bold text-slate-500 flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                  <span className="truncate">{game.badgeHint}</span>
                </div>

              </div>

              {/* Card Footer with Play Action */}
              <div className="p-6 pt-0 border-t border-slate-100 mt-2 flex items-center justify-between">
                <div>
                  {isPlayed ? (
                    <div className="text-xs font-bold text-emerald-600 flex items-center gap-1">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Kỷ lục: {game.bestScore} đ</span>
                    </div>
                  ) : (
                    <div className="text-xs font-bold text-slate-400">
                      Chưa hoàn thành
                    </div>
                  )}
                </div>

                <button
                  onClick={() => handleLaunchGame(game.view)}
                  className="flex items-center gap-2 bg-[#F27024] hover:bg-[#e05f15] text-white font-black px-5 py-2.5 rounded-xl text-xs shadow-md transition transform group-hover:scale-105 cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>{isPlayed ? 'Chơi Lại' : 'Bắt Đầu'}</span>
                </button>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
};
