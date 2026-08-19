import React, { useState } from 'react';
import { StudentProfile, GradeLevel, Gender } from '../types';
import { GRADES_DATA, AVATAR_OPTIONS } from '../data/grades';
import { sounds } from '../utils/audio';
import { Sparkles, ArrowRight, UserCheck, ShieldCheck, Check, AlertCircle, X } from 'lucide-react';

interface ProfileSelectorProps {
  currentProfile: StudentProfile | null;
  onSaveProfile: (profile: StudentProfile) => void;
  onClose: () => void;
  title?: string;
  subtitle?: string;
}

export const ProfileSelector: React.FC<ProfileSelectorProps> = ({
  currentProfile,
  onSaveProfile,
  onClose,
  title,
  subtitle
}) => {
  const [name, setName] = useState<string>(currentProfile?.name || '');
  const [grade, setGrade] = useState<GradeLevel>(currentProfile?.grade || 'grade-6');
  const [className, setClassName] = useState<string>(currentProfile?.className || '6A1');
  const [gender, setGender] = useState<Gender>(currentProfile?.gender || 'male');
  const [avatarId, setAvatarId] = useState<string>(currentProfile?.avatarId || 'avatar-frog');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const selectedGradeInfo = GRADES_DATA[grade];

  const handleGradeChange = (newGrade: GradeLevel) => {
    sounds.playClick();
    setGrade(newGrade);
    const num = newGrade.replace('grade-', '');
    // If current class starts with a single digit, update prefix
    if (/^[6-9]/.test(className)) {
      setClassName(`${num}${className.slice(1) || 'A1'}`);
    } else {
      setClassName(`${num}A1`);
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();

    if (!trimmedName || trimmedName.length < 2) {
      sounds.playWrong();
      setErrorMessage('Vui lòng nhập họ và tên học sinh (tối thiểu 2 ký tự).');
      return;
    }

    setErrorMessage(null);
    sounds.playCorrect();

    const trimmedClass = className.trim().toUpperCase() || `${grade.replace('grade-', '')}A1`;

    const updatedProfile: StudentProfile = {
      name: trimmedName,
      grade,
      className: trimmedClass,
      gender,
      avatarId,
      totalXP: currentProfile?.totalXP || 0,
      completedGameCount: currentProfile?.completedGameCount || 0,
      unlockedBadgeIds: currentProfile?.unlockedBadgeIds || ['badge-init'],
      streakDays: currentProfile?.streakDays || 1,
      gameScores: currentProfile?.gameScores || {
        scenario: 0,
        radar: 0,
        quiz: 0,
        matching: 0,
        bystander: 0
      },
      history: currentProfile?.history || []
    };

    onSaveProfile(updatedProfile);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-orange-200 my-8 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#F27024] text-white flex items-center justify-center text-2xl shadow-lg shadow-orange-200">
              🐸
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-900 font-display">
                {title || (currentProfile ? 'Cập Nhật Hồ Sơ Học Sinh FPT' : 'Đăng Ký Tham Gia • FPT School')}
              </h2>
              <p className="text-xs text-slate-500 font-medium mt-0.5">
                {subtitle || 'Nhập họ tên và khối lớp thực tế để tham gia thi đấu, tích điểm & nhận huy hiệu'}
              </p>
            </div>
          </div>
          {currentProfile && (
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-slate-600 p-2 rounded-xl hover:bg-slate-100 transition"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {errorMessage && (
          <div className="mt-4 p-3.5 bg-red-50 border border-red-200 rounded-2xl text-xs font-bold text-red-700 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
            <span>{errorMessage}</span>
          </div>
        )}

        <form onSubmit={handleSave} className="space-y-5 mt-5">
          
          {/* 1. Name & Class Name Inputs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-1.5">
                1. Họ và Tên Học Sinh <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                autoFocus
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errorMessage) setErrorMessage(null);
                }}
                placeholder="Ví dụ: Nguyễn Minh Anh"
                className="w-full px-4 py-3 rounded-2xl border-2 border-slate-200 text-sm focus:outline-none focus:border-[#F27024] font-semibold text-slate-800 bg-slate-50/50"
              />
            </div>

            <div>
              <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-1.5">
                2. Lớp Học (FPT School) <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={className}
                onChange={(e) => setClassName(e.target.value)}
                placeholder="Ví dụ: 6A1, 7A2, 8A3, 9A1"
                className="w-full px-4 py-3 rounded-2xl border-2 border-slate-200 text-sm focus:outline-none focus:border-[#F27024] font-bold text-slate-800 uppercase bg-slate-50/50"
              />
            </div>
          </div>

          {/* 2. Grade Selector */}
          <div>
            <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-2">
              3. Chọn Khối Lớp (THCS FPT)
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {(Object.keys(GRADES_DATA) as GradeLevel[]).map((gKey) => {
                const g = GRADES_DATA[gKey];
                const isSelected = grade === gKey;
                return (
                  <button
                    type="button"
                    key={gKey}
                    onClick={() => handleGradeChange(gKey)}
                    className={`p-3 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                      isSelected 
                        ? 'border-[#F27024] bg-orange-50/80 shadow-md shadow-orange-100 scale-102' 
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className={`text-xs font-black px-2 py-0.5 rounded-md text-white bg-gradient-to-r ${g.color}`}>
                        {g.shortName}
                      </span>
                      {isSelected && <Check className="w-4 h-4 text-[#F27024]" />}
                    </div>
                    <div className="text-[11px] font-bold text-slate-600 line-clamp-1 mt-1">{g.ageGroup}</div>
                  </button>
                );
              })}
            </div>

            {/* Selected Grade Highlight */}
            <div className="mt-2.5 p-3 rounded-2xl bg-orange-50 border border-orange-100 text-xs text-orange-950 flex items-start gap-2">
              <span className="text-base">💡</span>
              <div>
                <span className="font-bold text-[#F27024]">{selectedGradeInfo.name}: </span>
                <span className="text-slate-600 font-medium">{selectedGradeInfo.tagline}</span>
              </div>
            </div>
          </div>

          {/* 3. Gender Selector */}
          <div>
            <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-2">
              4. Giới Tính (Phân loại & Tình huống thấu cảm)
            </label>
            <div className="grid grid-cols-3 gap-3">
              {[
                { id: 'male', label: 'Nam Sinh', emoji: '👦', desc: 'Bản lĩnh, tôn trọng' },
                { id: 'female', label: 'Nữ Sinh', emoji: '👧', desc: 'Tự tin, thấu cảm' },
                { id: 'other', label: 'Khác', emoji: '✨', desc: 'Tôn trọng khác biệt' },
              ].map((item) => (
                <button
                  type="button"
                  key={item.id}
                  onClick={() => {
                    sounds.playClick();
                    setGender(item.id as Gender);
                  }}
                  className={`p-3 rounded-2xl border-2 text-center transition-all cursor-pointer ${
                    gender === item.id 
                      ? 'border-[#F27024] bg-orange-50 font-black shadow-xs' 
                      : 'border-slate-200 hover:border-slate-300 bg-white'
                  }`}
                >
                  <div className="text-2xl mb-1">{item.emoji}</div>
                  <div className="text-xs font-bold text-slate-800">{item.label}</div>
                  <div className="text-[10px] text-slate-400 font-medium line-clamp-1 mt-0.5">{item.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* 4. Mascot / Avatar Selector */}
          <div>
            <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-2">
              5. Chọn Avatar Đồng Hành
            </label>
            <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
              {AVATAR_OPTIONS.map((av) => (
                <button
                  type="button"
                  key={av.id}
                  onClick={() => {
                    sounds.playClick();
                    setAvatarId(av.id);
                  }}
                  className={`p-2 rounded-2xl border-2 flex flex-col items-center justify-center transition-all cursor-pointer ${
                    avatarId === av.id 
                      ? 'border-[#F27024] bg-orange-100/80 scale-105 shadow-xs' 
                      : 'border-slate-200 hover:border-orange-200 bg-slate-50'
                  }`}
                  title={av.name}
                >
                  <span className="text-2xl">{av.emoji}</span>
                  <span className="text-[9px] font-bold text-slate-700 mt-1 truncate w-full text-center">{av.name.split(' ')[0]}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              className="w-full bg-[#F27024] hover:bg-[#e05f15] text-white font-black py-4 px-6 rounded-2xl shadow-lg shadow-orange-200 transition transform hover:-translate-y-0.5 flex items-center justify-center gap-2 text-base cursor-pointer"
            >
              <ShieldCheck className="w-5 h-5" />
              <span>{currentProfile ? 'Lưu Thông Tin Hồ Sơ' : 'Đăng Nhập & Bắt Đầu Chơi Ngay!'}</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
