import React from 'react';
import { StudentProfile, AppView, Gender } from '../types';
import { GRADES_DATA, AVATAR_OPTIONS } from '../data/grades';
import { sounds } from '../utils/audio';
import { 
  ShieldCheck, 
  Trophy, 
  Gamepad2, 
  Home, 
  Volume2, 
  VolumeX, 
  PhoneCall, 
  Sparkles, 
  GraduationCap, 
  HeartHandshake, 
  MessageSquare,
  Lock,
  User,
  LogOut,
  UserPlus
} from 'lucide-react';

interface HeaderProps {
  currentView: AppView;
  setCurrentView: (view: AppView) => void;
  profile: StudentProfile | null;
  onOpenProfile: () => void;
  onLogout?: () => void;
  onOpenSOS: () => void;
  onOpenCounselor: () => void;
  onOpenReportBox: () => void;
  isSoundEnabled: boolean;
  setIsSoundEnabled: (enabled: boolean) => void;
  onQuickGenderChange?: (gender: Gender) => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  setCurrentView,
  profile,
  onOpenProfile,
  onLogout,
  onOpenSOS,
  onOpenCounselor,
  onOpenReportBox,
  isSoundEnabled,
  setIsSoundEnabled,
  onQuickGenderChange
}) => {
  const gradeInfo = profile ? GRADES_DATA[profile.grade] : null;
  const avatarInfo = profile ? AVATAR_OPTIONS.find(a => a.id === profile.avatarId) : null;

  const toggleSound = () => {
    const next = !isSoundEnabled;
    setIsSoundEnabled(next);
    sounds.enabled = next;
    if (next) sounds.playClick();
  };

  const handleNav = (view: AppView) => {
    sounds.playClick();
    setCurrentView(view);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
      {/* Top Banner Notice */}
      <div className="bg-gradient-to-r from-[#F27024] via-orange-500 to-amber-500 text-white text-xs py-1.5 px-4 font-medium flex items-center justify-between">
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="bg-white/20 px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider">FPT EDUCATION</span>
            <span className="hidden sm:inline text-xs font-semibold">Trường Học Hạnh Phúc • Chung tay xây dựng môi trường an toàn & thấu cảm</span>
          </div>
          <div className="flex items-center gap-3">
            <button 
              onClick={onOpenSOS}
              className="flex items-center gap-1 bg-red-600 hover:bg-red-700 text-white px-2.5 py-0.5 rounded-full text-xs font-black transition shadow-xs animate-pulse cursor-pointer"
              title="Đường dây nóng hỗ trợ khẩn cấp"
            >
              <PhoneCall className="w-3 h-3" />
              <span>SOS: 111</span>
            </button>
            <button
              onClick={onOpenCounselor}
              className="flex items-center gap-1 bg-white/20 hover:bg-white/30 text-white px-2 py-0.5 rounded-full text-xs font-bold transition cursor-pointer"
            >
              <Sparkles className="w-3 h-3 text-amber-300" />
              <span>Tâm tình AI</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Nav Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo */}
          <div 
            onClick={() => handleNav('home')} 
            className="flex items-center gap-3 cursor-pointer group select-none"
          >
            <div className="w-12 h-12 sm:w-13 sm:h-13 bg-[#F27024] rounded-2xl flex items-center justify-center shadow-lg shadow-orange-200 group-hover:scale-105 transition-transform shrink-0">
              <span className="text-white font-black text-xl tracking-tight">FPT</span>
            </div>
            <div>
              <div className="flex items-center gap-1.5 leading-none">
                <span className="text-[#F27024] font-black text-lg sm:text-xl tracking-tight font-display">SCHOOL</span>
                <span className="text-[10px] font-extrabold uppercase bg-orange-100 text-[#F27024] px-1.5 py-0.5 rounded-md">THCS</span>
              </div>
              <p className="text-[10px] sm:text-xs text-slate-500 font-bold uppercase tracking-tight mt-0.5">
                ANTI-BULLYING • CHUNG TAY PHÒNG CHỐNG BẠO LỰC
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            <button
              onClick={() => handleNav('home')}
              className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                currentView === 'home' 
                  ? 'bg-orange-50 text-[#F27024] shadow-xs' 
                  : 'text-slate-600 hover:text-[#F27024] hover:bg-slate-50'
              }`}
            >
              <Home className="w-4 h-4" />
              <span>Trang Chủ</span>
            </button>

            <button
              onClick={() => handleNav('game-hub')}
              className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                currentView.startsWith('play-') || currentView === 'game-hub'
                  ? 'bg-orange-50 text-[#F27024] shadow-xs' 
                  : 'text-slate-600 hover:text-orange-600 hover:bg-slate-50'
              }`}
            >
              <Gamepad2 className="w-4 h-4" />
              <span>Trò Chơi Tình Huống</span>
            </button>

            <button
              onClick={() => handleNav('achievements')}
              className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                currentView === 'achievements'
                  ? 'bg-orange-50 text-[#F27024] shadow-xs' 
                  : 'text-slate-600 hover:text-orange-600 hover:bg-slate-50'
              }`}
            >
              <Trophy className="w-4 h-4 text-amber-500" />
              <span>Bảng Xếp Hạng</span>
            </button>

            <button
              onClick={onOpenReportBox}
              className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-slate-600 hover:text-sky-600 hover:bg-sky-50 transition-all cursor-pointer"
              title="Hộp thư thấu cảm ẩn danh dành cho học sinh"
            >
              <MessageSquare className="w-4 h-4 text-sky-500" />
              <span>Hộp Thư Ẩn Danh</span>
            </button>

            <button
              onClick={() => handleNav('teacher-dashboard')}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                currentView === 'teacher-dashboard'
                  ? 'bg-slate-800 text-white border-slate-800 shadow-xs' 
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Dashboard Giáo Viên</span>
            </button>
          </nav>

          {/* Right Action: Gender Switcher + Sound + Profile Card */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Quick Gender Switcher if logged in */}
            {profile && (
              <div className="hidden sm:flex items-center bg-slate-100 rounded-full p-1 space-x-1 border border-slate-200">
                <button
                  onClick={() => onQuickGenderChange && onQuickGenderChange('male')}
                  className={`text-xs font-extrabold px-3 py-1 rounded-full transition-all cursor-pointer ${
                    profile.gender === 'male'
                      ? 'bg-blue-600 text-white shadow-sm ring-1 ring-blue-400'
                      : 'bg-white text-blue-600 hover:bg-blue-50 border border-blue-100'
                  }`}
                >
                  Nam
                </button>
                <button
                  onClick={() => onQuickGenderChange && onQuickGenderChange('female')}
                  className={`text-xs font-extrabold px-3 py-1 rounded-full transition-all cursor-pointer ${
                    profile.gender === 'female'
                      ? 'bg-pink-500 text-white shadow-sm ring-1 ring-pink-400'
                      : 'bg-white text-pink-600 hover:bg-pink-50 border border-pink-100'
                  }`}
                >
                  Nữ
                </button>
              </div>
            )}

            {/* Audio Toggle */}
            <button
              onClick={toggleSound}
              className="p-2.5 rounded-xl text-slate-500 hover:text-[#F27024] hover:bg-orange-50 transition cursor-pointer"
              title={isSoundEnabled ? 'Tắt âm thanh' : 'Bật âm thanh'}
              aria-label="Toggle sound"
            >
              {isSoundEnabled ? <Volume2 className="w-5 h-5 text-[#F27024]" /> : <VolumeX className="w-5 h-5 text-slate-400" />}
            </button>

            {/* Real Student Profile Card OR Registration Button */}
            {profile ? (
              <div className="flex items-center gap-2">
                <button
                  onClick={onOpenProfile}
                  className="flex items-center gap-2.5 bg-white hover:bg-orange-50/70 border border-slate-200 hover:border-orange-300 p-1.5 pr-3 rounded-2xl transition shadow-xs text-left group cursor-pointer"
                  title="Chỉnh sửa hồ sơ học sinh"
                >
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-lg shadow-inner ${
                    profile.gender === 'female' 
                      ? 'bg-pink-100 border-2 border-white ring-2 ring-pink-400' 
                      : 'bg-blue-100 border-2 border-white ring-2 ring-blue-400'
                  }`}>
                    {avatarInfo?.emoji || '🐸'}
                  </div>
                  <div className="hidden sm:block">
                    <div className="flex items-center gap-1.5">
                      <span className="font-black text-xs text-slate-800 truncate max-w-[110px] group-hover:text-[#F27024] transition">
                        {profile.name}
                      </span>
                      <span className="text-[10px] font-black bg-[#F27024] text-white px-1.5 py-0.2 rounded-md">
                        {profile.className}
                      </span>
                    </div>
                    <div className="text-[10px] text-slate-500 font-bold flex items-center gap-1 mt-0.5">
                      <span className="text-[#F27024]">⭐ {profile.totalXP} XP</span>
                      <span>• {profile.unlockedBadgeIds.length} 🎖️</span>
                    </div>
                  </div>
                </button>

                {onLogout && (
                  <button
                    onClick={onLogout}
                    className="p-2 rounded-xl text-slate-400 hover:text-red-600 hover:bg-red-50 transition border border-slate-200 hidden sm:flex items-center justify-center cursor-pointer"
                    title="Đổi học sinh khác / Đăng xuất"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                )}
              </div>
            ) : (
              <button
                onClick={onOpenProfile}
                className="flex items-center gap-1.5 bg-[#F27024] hover:bg-[#e05f15] text-white text-xs sm:text-sm font-black px-4 py-2.5 rounded-xl shadow-md shadow-orange-200 transition transform hover:-translate-y-0.5 cursor-pointer"
              >
                <UserPlus className="w-4 h-4" />
                <span>Đăng Nhập Học Sinh</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Sub-Navigation Bar */}
      <div className="lg:hidden flex items-center justify-around border-t border-slate-100 bg-white px-2 py-2 text-[11px] font-bold text-slate-600">
        <button 
          onClick={() => handleNav('home')} 
          className={`flex flex-col items-center py-1 px-2 rounded-lg cursor-pointer ${currentView === 'home' ? 'text-[#F27024]' : ''}`}
        >
          <Home className="w-4 h-4 mb-0.5" />
          <span>Trang chủ</span>
        </button>
        <button 
          onClick={() => handleNav('game-hub')} 
          className={`flex flex-col items-center py-1 px-2 rounded-lg cursor-pointer ${currentView.startsWith('play-') || currentView === 'game-hub' ? 'text-[#F27024]' : ''}`}
        >
          <Gamepad2 className="w-4 h-4 mb-0.5" />
          <span>Trò chơi</span>
        </button>
        <button 
          onClick={() => handleNav('achievements')} 
          className={`flex flex-col items-center py-1 px-2 rounded-lg cursor-pointer ${currentView === 'achievements' ? 'text-[#F27024]' : ''}`}
        >
          <Trophy className="w-4 h-4 mb-0.5 text-amber-500" />
          <span>BXH</span>
        </button>
        <button 
          onClick={onOpenReportBox} 
          className="flex flex-col items-center py-1 px-2 rounded-lg text-sky-600 cursor-pointer"
        >
          <MessageSquare className="w-4 h-4 mb-0.5" />
          <span>Hộp thư</span>
        </button>
        <button 
          onClick={() => handleNav('teacher-dashboard')} 
          className={`flex flex-col items-center py-1 px-2 rounded-lg cursor-pointer ${currentView === 'teacher-dashboard' ? 'text-slate-900' : ''}`}
        >
          <GraduationCap className="w-4 h-4 mb-0.5" />
          <span>Giáo viên</span>
        </button>
      </div>
    </header>
  );
};
