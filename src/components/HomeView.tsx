import React, { useState } from 'react';
import { StudentProfile, AppView, GradeLevel, Gender } from '../types';
import { GRADES_DATA, AVATAR_OPTIONS } from '../data/grades';
import { INITIAL_LEADERBOARD } from '../data/mockLeaderboard';
import { sounds } from '../utils/audio';
import { 
  ShieldCheck, 
  Gamepad2, 
  Trophy, 
  Sparkles, 
  ArrowRight, 
  BrainCircuit, 
  Flame, 
  CheckCircle2, 
  ChevronRight,
  BookOpen,
  Award,
  Zap,
  Target,
  MessageSquare,
  UserCheck,
  UserPlus,
  Lock
} from 'lucide-react';

interface HomeViewProps {
  profile: StudentProfile | null;
  setCurrentView: (view: AppView) => void;
  onSelectGrade: (grade: GradeLevel) => void;
  onOpenProfile: (targetGame?: AppView) => void;
  onOpenSOS: () => void;
  onOpenCounselor: () => void;
  onOpenReportBox: () => void;
  onDirectLogin?: (profile: StudentProfile, targetGame?: AppView) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  profile,
  setCurrentView,
  onSelectGrade,
  onOpenProfile,
  onOpenSOS,
  onOpenCounselor,
  onOpenReportBox,
  onDirectLogin
}) => {
  // Quick inline login state if not logged in
  const [quickName, setQuickName] = useState('');
  const [quickGrade, setQuickGrade] = useState<GradeLevel>('grade-6');
  const [quickClass, setQuickClass] = useState('6A1');
  const [quickGender, setQuickGender] = useState<Gender>('male');
  const [quickAvatar, setQuickAvatar] = useState('avatar-frog');
  const [quickError, setQuickError] = useState<string | null>(null);

  const handleStartGame = (gameView: AppView) => {
    sounds.playClick();
    if (!profile) {
      onOpenProfile(gameView);
    } else {
      setCurrentView(gameView);
    }
  };

  const handleGradeClick = (grade: GradeLevel) => {
    sounds.playClick();
    onSelectGrade(grade);
    if (!profile) {
      onOpenProfile('game-hub');
    }
  };

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = quickName.trim();
    if (!trimmed || trimmed.length < 2) {
      sounds.playWrong();
      setQuickError('Vui lòng nhập họ tên của bạn (tối thiểu 2 ký tự).');
      return;
    }

    setQuickError(null);
    sounds.playCorrect();

    const newProfile: StudentProfile = {
      name: trimmed,
      grade: quickGrade,
      className: quickClass.trim().toUpperCase() || `${quickGrade.replace('grade-', '')}A1`,
      gender: quickGender,
      avatarId: quickAvatar,
      totalXP: 0,
      completedGameCount: 0,
      unlockedBadgeIds: ['badge-init'],
      streakDays: 1,
      gameScores: {
        scenario: 0,
        radar: 0,
        quiz: 0,
        matching: 0,
        bystander: 0
      },
      history: []
    };

    if (onDirectLogin) {
      onDirectLogin(newProfile, 'game-hub');
    }
  };

  const topStudents = INITIAL_LEADERBOARD.slice(0, 4);

  return (
    <div className="space-y-12 pb-16">
      
      {/* 1. HERO SECTION WITH VIBRANT PALETTE & REAL LOGIN GATE */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-orange-500 via-[#F27024] to-amber-500 text-white p-6 sm:p-10 lg:p-12 shadow-xl shadow-orange-100 border border-orange-400/30">
        
        {/* Background ambient blurs */}
        <div className="absolute -right-16 -bottom-16 w-80 h-80 bg-white/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute left-1/4 -top-20 w-64 h-64 bg-amber-300/15 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Hero Message */}
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-black tracking-wider uppercase shadow-xs">
              <span className="w-2 h-2 rounded-full bg-amber-300 animate-ping" />
              <span>FPT SCHOOL • ANTI-BULLYING</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight font-display leading-[1.15]">
              FPT School – Chung Tay <br />
              <span className="text-amber-200 underline decoration-wavy decoration-amber-300">Nói Không Với Bạo Lực</span>
            </h1>

            <p className="text-orange-50 text-sm sm:text-base leading-relaxed max-w-xl font-normal">
              Chào mừng các FPTers THCS! Hãy đăng nhập bằng họ tên thật của bạn để tham gia chuỗi trò chơi tương tác thực tế, tích điểm danh dự và nhận <strong>Chứng Nhận Đại Sứ Học Đường</strong>.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => {
                  sounds.playClick();
                  if (profile) setCurrentView('game-hub');
                  else onOpenProfile('game-hub');
                }}
                className="flex items-center gap-2 bg-white text-[#F27024] hover:bg-orange-50 font-black px-6 py-3.5 rounded-2xl shadow-lg hover:shadow-xl transition transform hover:-translate-y-0.5 text-sm sm:text-base cursor-pointer"
              >
                <Gamepad2 className="w-5 h-5 text-[#F27024]" />
                <span>{profile ? 'Vào Đấu Trường Game' : 'Đăng Nhập & Chơi Ngay'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => {
                  sounds.playClick();
                  setCurrentView('achievements');
                }}
                className="flex items-center gap-2 bg-orange-700/60 hover:bg-orange-700/80 border border-orange-300/40 text-white font-bold px-4 py-3.5 rounded-2xl backdrop-blur-sm transition text-sm cursor-pointer"
              >
                <Trophy className="w-4 h-4 text-amber-300" />
                <span>Bảng Xếp Hạng</span>
              </button>

              <button
                onClick={onOpenCounselor}
                className="flex items-center gap-2 bg-white/15 hover:bg-white/25 text-white font-bold px-4 py-3.5 rounded-2xl backdrop-blur-sm transition text-sm cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>Tâm Tình AI</span>
              </button>
            </div>

            {/* Checkpoints */}
            <div className="flex flex-wrap items-center gap-4 text-xs font-bold text-orange-100 pt-1">
              <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-amber-300" /> Phân loại Khối 6 – 9</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-amber-300" /> 5 Game Tương Tác</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-amber-300" /> Không Dùng User Ảo</span>
            </div>
          </div>

          {/* Right Card: Real User Score OR Quick Registration Card */}
          <div className="lg:col-span-5 flex justify-center">
            {profile ? (
              /* LOGGED-IN STUDENT CARD */
              <div className="w-full max-w-sm bg-gradient-to-br from-orange-400 to-[#F27024] rounded-3xl p-6 text-white shadow-2xl shadow-orange-200/50 border border-white/25 relative">
                
                {/* Mascot Floating Badge */}
                <div className="w-20 h-20 sm:w-24 sm:h-24 mx-auto rounded-3xl bg-white p-1 shadow-lg -mt-12 flex items-center justify-center animate-float">
                  <div className="w-full h-full bg-orange-50 rounded-2xl flex items-center justify-center text-4xl sm:text-5xl shadow-inner">
                    {AVATAR_OPTIONS.find(a => a.id === profile.avatarId)?.emoji || '🐸'}
                  </div>
                </div>

                <div className="text-center mt-3">
                  <div className="inline-flex items-center gap-1 bg-white/20 px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase text-amber-200 mb-1">
                    <UserCheck className="w-3 h-3" />
                    <span>Học Sinh Đang Tham Gia</span>
                  </div>
                  <h3 className="font-black text-2xl text-white font-display">
                    {profile.name}
                  </h3>
                  <p className="text-xs text-orange-100 font-bold mt-0.5">
                    Lớp {profile.className} • {GRADES_DATA[profile.grade]?.name} ({profile.gender === 'female' ? 'Nữ Sinh' : 'Nam Sinh'})
                  </p>
                </div>

                {/* XP Progress Bar */}
                <div className="mt-5 p-4 bg-white/20 backdrop-blur-xs rounded-2xl border border-white/25">
                  <div className="flex items-center justify-between text-xs font-bold uppercase tracking-widest text-orange-100 mb-1">
                    <span>Điểm cá nhân</span>
                    <span className="text-amber-200">⭐ {profile.totalXP} XP</span>
                  </div>
                  <div className="text-3xl font-black text-white font-display">
                    {profile.totalXP}
                  </div>
                  <div className="mt-2 h-2 w-full bg-white/30 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-white transition-all duration-500 rounded-full"
                      style={{ width: `${Math.min(100, Math.max(15, (profile.totalXP / 600) * 100))}%` }}
                    />
                  </div>
                  <p className="text-[10px] mt-2 text-orange-100 font-medium">
                    {profile.totalXP >= 500 
                      ? '🎉 Xuất sắc! Bạn đã đủ điều kiện nhận Chứng Nhận Đại Sứ.'
                      : `Chỉ còn ${Math.max(0, 500 - profile.totalXP)} điểm để mở khóa Huy Hiệu Vàng!`}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2 mt-4">
                  <button
                    onClick={() => {
                      sounds.playClick();
                      onOpenProfile();
                    }}
                    className="w-full bg-white hover:bg-orange-50 text-[#F27024] font-black py-2.5 rounded-xl text-xs transition shadow-sm flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <span>Sửa Thông Tin</span>
                  </button>
                  <button
                    onClick={() => {
                      sounds.playClick();
                      setCurrentView('game-hub');
                    }}
                    className="w-full bg-amber-400 hover:bg-amber-300 text-slate-900 font-black py-2.5 rounded-xl text-xs transition shadow-sm flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <Gamepad2 className="w-3.5 h-3.5" />
                    <span>Chơi Game Ngay</span>
                  </button>
                </div>

              </div>
            ) : (
              /* DIRECT REGISTRATION FORM WHEN NO USER IS LOGGED IN */
              <div className="w-full max-w-sm bg-white rounded-3xl p-6 text-slate-800 shadow-2xl border-2 border-orange-300 relative">
                
                <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                  <div className="w-10 h-10 rounded-xl bg-[#F27024] text-white flex items-center justify-center text-xl shadow-md">
                    📝
                  </div>
                  <div>
                    <h3 className="font-black text-base text-slate-800 font-display">
                      Đăng Ký Học Sinh FPT
                    </h3>
                    <p className="text-[11px] text-slate-500 font-medium">
                      Nhập họ tên thật để bắt đầu thi đấu
                    </p>
                  </div>
                </div>

                {quickError && (
                  <div className="mt-3 p-2 bg-red-50 border border-red-200 rounded-xl text-[11px] font-bold text-red-600">
                    {quickError}
                  </div>
                )}

                <form onSubmit={handleQuickSubmit} className="space-y-3.5 mt-3 text-left">
                  <div>
                    <label className="block text-[11px] font-black text-slate-700 uppercase tracking-tight mb-1">
                      Họ và Tên Học Sinh <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={quickName}
                      onChange={(e) => {
                        setQuickName(e.target.value);
                        if (quickError) setQuickError(null);
                      }}
                      placeholder="Ví dụ: Nguyễn Minh Anh"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold focus:outline-none focus:border-[#F27024] text-slate-800 bg-slate-50"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[11px] font-black text-slate-700 uppercase tracking-tight mb-1">
                        Khối Lớp
                      </label>
                      <select
                        value={quickGrade}
                        onChange={(e) => {
                          const g = e.target.value as GradeLevel;
                          setQuickGrade(g);
                          setQuickClass(`${g.replace('grade-', '')}A1`);
                        }}
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold focus:outline-none focus:border-[#F27024] bg-slate-50 text-slate-800"
                      >
                        <option value="grade-6">Khối 6 (Lớp 6)</option>
                        <option value="grade-7">Khối 7 (Lớp 7)</option>
                        <option value="grade-8">Khối 8 (Lớp 8)</option>
                        <option value="grade-9">Khối 9 (Lớp 9)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[11px] font-black text-slate-700 uppercase tracking-tight mb-1">
                        Lớp Học
                      </label>
                      <input
                        type="text"
                        required
                        value={quickClass}
                        onChange={(e) => setQuickClass(e.target.value)}
                        placeholder="6A1, 7A2..."
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold uppercase focus:outline-none focus:border-[#F27024] bg-slate-50 text-slate-800"
                      >
                      </input>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-black text-slate-700 uppercase tracking-tight mb-1">
                      Giới Tính
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setQuickGender('male')}
                        className={`py-1.5 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer ${
                          quickGender === 'male' 
                            ? 'bg-blue-50 border-blue-500 text-blue-700 ring-1 ring-blue-400' 
                            : 'border-slate-200 text-slate-600 bg-slate-50'
                        }`}
                      >
                        <span>👦</span>
                        <span>Nam Sinh</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setQuickGender('female')}
                        className={`py-1.5 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer ${
                          quickGender === 'female' 
                            ? 'bg-pink-50 border-pink-500 text-pink-700 ring-1 ring-pink-400' 
                            : 'border-slate-200 text-slate-600 bg-slate-50'
                        }`}
                      >
                        <span>👧</span>
                        <span>Nữ Sinh</span>
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#F27024] hover:bg-[#e05f15] text-white font-black py-3 rounded-xl text-xs transition shadow-md flex items-center justify-center gap-2 cursor-pointer mt-2"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span>Đăng Ký & Vào Chơi Ngay</span>
                  </button>
                </form>

              </div>
            )}
          </div>

        </div>
      </section>

      {/* 2. CHỌN KHỐI LỚP (4 VIBRANT GRADE CARDS) */}
      <section className="space-y-6">
        <div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-800 font-display">
            Hãy chọn khối lớp của bạn!
          </h2>
          <p className="text-slate-500 text-xs sm:text-sm mt-1">
            Nội dung được thiết kế phù hợp cho từng lứa tuổi để học mà chơi – chơi mà học.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Khối 6 */}
          <div 
            onClick={() => handleGradeClick('grade-6')}
            className={`group bg-white p-6 rounded-3xl shadow-sm border transition-all cursor-pointer text-center relative overflow-hidden ${
              profile?.grade === 'grade-6'
                ? 'border-2 border-[#F27024] shadow-lg shadow-orange-100 ring-2 ring-orange-200'
                : 'border-slate-200 hover:border-[#F27024] hover:shadow-xl'
            }`}
          >
            {profile?.grade === 'grade-6' && (
              <div className="absolute top-2 right-2 bg-[#F27024] text-white text-[10px] font-black px-2.5 py-1 rounded-full shadow-xs">
                ĐANG HỌC
              </div>
            )}
            <div className="w-16 h-16 bg-blue-100 rounded-2xl mx-auto mb-4 flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">
              🎒
            </div>
            <h3 className="font-black text-xl text-slate-800 font-display">Khối 6</h3>
            <p className="text-xs text-blue-600 font-bold mt-1">Tân Binh Hòa Nhập</p>
            <p className="text-[11px] text-slate-400 mt-2 uppercase tracking-tight font-bold">
              12 Bài học • 4 Game
            </p>
          </div>

          {/* Khối 7 */}
          <div 
            onClick={() => handleGradeClick('grade-7')}
            className={`group bg-white p-6 rounded-3xl shadow-sm border transition-all cursor-pointer text-center relative overflow-hidden ${
              profile?.grade === 'grade-7'
                ? 'border-2 border-[#F27024] shadow-lg shadow-orange-100 ring-2 ring-orange-200'
                : 'border-slate-200 hover:border-[#F27024] hover:shadow-xl'
            }`}
          >
            {profile?.grade === 'grade-7' && (
              <div className="absolute top-2 right-2 bg-[#F27024] text-white text-[10px] font-black px-2.5 py-1 rounded-full shadow-xs">
                ĐANG HỌC
              </div>
            )}
            <div className="w-16 h-16 bg-orange-100 rounded-2xl mx-auto mb-4 flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">
              📚
            </div>
            <h3 className="font-black text-xl text-slate-800 font-display">Khối 7</h3>
            <p className="text-xs text-[#F27024] font-bold mt-1">Khẳng Định Cá Tính</p>
            <p className="text-[11px] text-slate-400 mt-2 uppercase tracking-tight font-bold">
              10 Bài học • 5 Game
            </p>
          </div>

          {/* Khối 8 */}
          <div 
            onClick={() => handleGradeClick('grade-8')}
            className={`group bg-white p-6 rounded-3xl shadow-sm border transition-all cursor-pointer text-center relative overflow-hidden ${
              profile?.grade === 'grade-8'
                ? 'border-2 border-[#F27024] shadow-lg shadow-orange-100 ring-2 ring-orange-200'
                : 'border-slate-200 hover:border-[#F27024] hover:shadow-xl'
            }`}
          >
            {profile?.grade === 'grade-8' && (
              <div className="absolute top-2 right-2 bg-[#F27024] text-white text-[10px] font-black px-2.5 py-1 rounded-full shadow-xs">
                ĐANG HỌC
              </div>
            )}
            <div className="w-16 h-16 bg-purple-100 rounded-2xl mx-auto mb-4 flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">
              🧠
            </div>
            <h3 className="font-black text-xl text-slate-800 font-display">Khối 8</h3>
            <p className="text-xs text-purple-600 font-bold mt-1">Hiệp Sĩ Mạng FPT</p>
            <p className="text-[11px] text-slate-400 mt-2 uppercase tracking-tight font-bold">
              15 Bài học • 6 Game
            </p>
          </div>

          {/* Khối 9 */}
          <div 
            onClick={() => handleGradeClick('grade-9')}
            className={`group bg-white p-6 rounded-3xl shadow-sm border transition-all cursor-pointer text-center relative overflow-hidden ${
              profile?.grade === 'grade-9'
                ? 'border-2 border-[#F27024] shadow-lg shadow-orange-100 ring-2 ring-orange-200'
                : 'border-slate-200 hover:border-[#F27024] hover:shadow-xl'
            }`}
          >
            {profile?.grade === 'grade-9' && (
              <div className="absolute top-2 right-2 bg-[#F27024] text-white text-[10px] font-black px-2.5 py-1 rounded-full shadow-xs">
                ĐANG HỌC
              </div>
            )}
            <div className="w-16 h-16 bg-green-100 rounded-2xl mx-auto mb-4 flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">
              🎓
            </div>
            <h3 className="font-black text-xl text-slate-800 font-display">Khối 9</h3>
            <p className="text-xs text-green-600 font-bold mt-1">Bản Lĩnh Trưởng Thành</p>
            <p className="text-[11px] text-slate-400 mt-2 uppercase tracking-tight font-bold">
              12 Bài học • 8 Game
            </p>
          </div>

        </div>
      </section>

      {/* 3. SPLIT SECTION: THỬ THÁCH HÔM NAY + TOP CHIẾN BINH */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left: Thử thách hôm nay */}
        <div className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-black text-xl text-slate-800 font-display flex items-center gap-2">
              <span className="text-2xl">🔥</span>
              <span>Thử Thách Hôm Nay</span>
            </h3>
            <button
              onClick={() => {
                sounds.playClick();
                if (profile) setCurrentView('game-hub');
                else onOpenProfile('game-hub');
              }}
              className="text-[#F27024] hover:text-orange-700 font-bold text-xs sm:text-sm flex items-center gap-1 cursor-pointer"
            >
              <span>Xem tất cả game</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-3 pt-2">
            
            {/* Daily Item 1 */}
            <div className="flex items-center p-4 bg-slate-50 hover:bg-orange-50/50 rounded-2xl border border-slate-100 transition">
              <div className="w-12 h-12 bg-white rounded-xl shadow-xs flex items-center justify-center text-2xl mr-4 border border-slate-100 shrink-0">
                💡
              </div>
              <div className="flex-1 min-w-0 mr-3">
                <p className="font-bold text-sm text-slate-800 leading-tight">
                  Nhận diện bạo lực mạng & Tẩy chay group
                </p>
                <p className="text-xs text-slate-400 font-medium mt-0.5">
                  Radar quét hành vi • <strong className="text-orange-600 font-bold">+150 Điểm</strong>
                </p>
              </div>
              <button
                onClick={() => handleStartGame('play-radar')}
                className="bg-[#F27024] hover:bg-[#e05f15] text-white px-5 py-2 rounded-full text-xs font-black shadow-sm transition cursor-pointer"
              >
                Chơi
              </button>
            </div>

            {/* Daily Item 2 */}
            <div className="flex items-center p-4 bg-slate-50 hover:bg-orange-50/50 rounded-2xl border border-slate-100 transition">
              <div className="w-12 h-12 bg-white rounded-xl shadow-xs flex items-center justify-center text-2xl mr-4 border border-slate-100 shrink-0">
                ⚡
              </div>
              <div className="flex-1 min-w-0 mr-3">
                <p className="font-bold text-sm text-slate-800 leading-tight">
                  Đấu trí nhanh: Hotline khẩn cấp 111 & Luật trẻ em
                </p>
                <p className="text-xs text-slate-400 font-medium mt-0.5">
                  Quiz tốc độ 20s • <strong className="text-orange-600 font-bold">+200 Điểm</strong>
                </p>
              </div>
              <button
                onClick={() => handleStartGame('play-quiz')}
                className="bg-[#F27024] hover:bg-[#e05f15] text-white px-5 py-2 rounded-full text-xs font-black shadow-sm transition cursor-pointer"
              >
                Chơi
              </button>
            </div>

            {/* Daily Item 3 */}
            <div className="flex items-center p-4 bg-slate-50 hover:bg-orange-50/50 rounded-2xl border border-slate-100 transition">
              <div className="w-12 h-12 bg-white rounded-xl shadow-xs flex items-center justify-center text-2xl mr-4 border border-slate-100 shrink-0">
                🤝
              </div>
              <div className="flex-1 min-w-0 mr-3">
                <p className="font-bold text-sm text-slate-800 leading-tight">
                  Kỹ năng can thiệp thông thái (Mô hình 4D FPT)
                </p>
                <p className="text-xs text-slate-400 font-medium mt-0.5">
                  Thử thách sứ giả hòa bình • <strong className="text-orange-600 font-bold">+250 Điểm</strong>
                </p>
              </div>
              <button
                onClick={() => handleStartGame('play-bystander')}
                className="bg-[#F27024] hover:bg-[#e05f15] text-white px-5 py-2 rounded-full text-xs font-black shadow-sm transition cursor-pointer"
              >
                Chơi
              </button>
            </div>

          </div>
        </div>

        {/* Right: Top Chiến Binh */}
        <div className="lg:col-span-4 bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200 flex flex-col justify-between">
          <div>
            <h3 className="font-black text-xl text-slate-800 font-display mb-4 flex items-center gap-2">
              <span className="text-2xl">🥇</span>
              <span>Top Chiến Binh</span>
            </h3>

            <div className="space-y-3.5">
              {topStudents.map((st, index) => (
                <div key={st.id} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <span className={`text-xs font-black w-4 ${
                      index === 0 ? 'text-amber-500 font-extrabold' : 'text-slate-400'
                    }`}>
                      {index + 1}
                    </span>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${
                      index === 0 ? 'bg-orange-100' : index === 1 ? 'bg-blue-100' : 'bg-pink-100'
                    }`}>
                      {st.gender === 'female' ? '👧' : '👦'}
                    </div>
                    <div>
                      <span className="text-xs font-bold text-slate-800 block truncate max-w-[100px]">
                        {st.name}
                      </span>
                      <span className="text-[10px] text-slate-400 font-medium">Lớp {st.className}</span>
                    </div>
                  </div>
                  <span className="text-xs font-black text-[#F27024]">
                    {st.xp.toLocaleString()} XP
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 mt-4 border-t border-slate-100 text-center">
            <button
              onClick={() => {
                sounds.playClick();
                setCurrentView('achievements');
              }}
              className="text-[11px] font-black text-[#F27024] hover:underline uppercase tracking-widest cursor-pointer"
            >
              Xem toàn bộ bảng xếp hạng &rarr;
            </button>
          </div>
        </div>

      </section>

      {/* 4. 03 GIÁ TRỊ VĂN HÓA FPT SCHOOL */}
      <section className="bg-orange-50/70 rounded-3xl p-8 sm:p-10 border border-orange-200">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="text-xs font-black text-[#F27024] uppercase tracking-widest">Văn Hóa Học Đường FPT</span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 font-display mt-1">
            03 Giá Trị Xây Dựng Trường Học Hạnh Phúc
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-3xl p-6 shadow-xs border border-orange-100 text-center">
            <div className="w-14 h-14 rounded-2xl bg-orange-100 text-[#F27024] flex items-center justify-center text-3xl mx-auto mb-4">
              🤝
            </div>
            <h3 className="font-bold text-base text-slate-800 mb-2">Tôn Trọng Sự Khác Biệt</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Mỗi bạn học sinh FPT đều có ngoại hình, tính cách và sở thích độc đáo. Tôn trọng người khác chính là thể hiện sự văn minh của chính mình.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-xs border border-orange-100 text-center">
            <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center text-3xl mx-auto mb-4">
              💡
            </div>
            <h3 className="font-bold text-base text-slate-800 mb-2">Tinh Thần Đổi Mới</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Làm chủ công nghệ số, sử dụng mạng xã hội thông minh, không biến mạng Internet thành nơi lan truyền tổn thương hay bôi nhọ bạn bè.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-xs border border-orange-100 text-center">
            <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center text-3xl mx-auto mb-4">
              🛡️
            </div>
            <h3 className="font-bold text-base text-slate-800 mb-2">Tình Đồng Đội Gắn Kết</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Không đứng ngoài cuộc khi bạn bè bị bắt nạt. Lên tiếng đúng lúc và tìm kiếm sự hỗ trợ an toàn từ thầy cô để bảo vệ nhau.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
};
