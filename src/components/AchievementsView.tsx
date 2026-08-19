import React, { useState } from 'react';
import { StudentProfile, GradeLevel, AppView } from '../types';
import { BADGES_DATA } from '../data/badges';
import { INITIAL_LEADERBOARD } from '../data/mockLeaderboard';
import { GRADES_DATA, AVATAR_OPTIONS } from '../data/grades';
import { sounds } from '../utils/audio';
import { 
  Trophy, 
  Award, 
  Sparkles, 
  Medal, 
  Flame, 
  Star, 
  Crown, 
  ArrowRight, 
  CheckCircle2, 
  Lock,
  Filter,
  ShieldCheck,
  UserPlus
} from 'lucide-react';

interface AchievementsViewProps {
  profile: StudentProfile | null;
  setCurrentView: (view: AppView) => void;
  onOpenCertificate: () => void;
  onOpenProfile: () => void;
}

export const AchievementsView: React.FC<AchievementsViewProps> = ({
  profile,
  setCurrentView,
  onOpenCertificate,
  onOpenProfile
}) => {
  const [activeTab, setActiveTab] = useState<'badges' | 'leaderboard'>('leaderboard');
  const [leaderboardFilter, setLeaderboardFilter] = useState<'all' | GradeLevel>('all');
  const [badgeFilter, setBadgeFilter] = useState<'all' | 'unlocked' | 'locked'>('all');

  // Insert current user into leaderboard for real-time ranking if logged in
  const userEntry = profile ? {
    id: 'user-current',
    name: profile.name,
    className: profile.className,
    grade: profile.grade,
    gender: profile.gender,
    avatarId: profile.avatarId,
    xp: profile.totalXP,
    badgeCount: profile.unlockedBadgeIds.length,
    rank: 1
  } : null;

  const rawList = [
    ...(userEntry ? [userEntry] : []),
    ...INITIAL_LEADERBOARD.filter(entry => profile ? entry.name !== profile.name : true)
  ].sort((a, b) => b.xp - a.xp);

  const rankedList = rawList.map((item, index) => ({
    ...item,
    rank: index + 1
  }));

  const filteredLeaderboard = leaderboardFilter === 'all'
    ? rankedList
    : rankedList.filter(item => item.grade === leaderboardFilter);

  const userRank = userEntry ? (rankedList.find(i => i.id === 'user-current')?.rank || 1) : null;

  // Filtered badges
  const unlockedBadgeIds = profile?.unlockedBadgeIds || [];
  const filteredBadges = BADGES_DATA.filter(b => {
    const isUnlocked = unlockedBadgeIds.includes(b.id);
    if (badgeFilter === 'unlocked') return isUnlocked;
    if (badgeFilter === 'locked') return !isUnlocked;
    return true;
  });

  return (
    <div className="space-y-10 pb-16">
      
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-amber-500 via-[#F27024] to-orange-600 text-white p-6 sm:p-8 shadow-xl">
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          
          <div className="flex items-center gap-4 sm:gap-6">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-3xl bg-white/20 backdrop-blur-md p-1 shadow-lg flex items-center justify-center shrink-0">
              <div className="w-full h-full bg-white rounded-2xl flex items-center justify-center text-4xl sm:text-5xl shadow-inner">
                🏆
              </div>
            </div>
            <div>
              <span className="text-xs font-black uppercase tracking-wider bg-white/20 px-2.5 py-0.5 rounded-full">
                Vinh Danh Học Sinh FPT School
              </span>
              <h1 className="text-2xl sm:text-3xl font-black font-display mt-1">
                Bảng Vàng Danh Dự & Huy Hiệu
              </h1>
              <p className="text-orange-100 text-xs sm:text-sm mt-1 max-w-xl font-medium">
                Ghi nhận nỗ lực rèn luyện kỹ năng phòng chống bạo lực và xây dựng trường học hạnh phúc của bạn.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {profile ? (
              <button
                onClick={() => {
                  sounds.playClick();
                  onOpenCertificate();
                }}
                className="flex items-center gap-2 bg-white text-[#F27024] hover:bg-orange-50 font-black px-5 py-3.5 rounded-2xl shadow-lg transition transform hover:-translate-y-0.5 text-sm shrink-0 cursor-pointer"
              >
                <Award className="w-5 h-5 text-[#F27024]" />
                <span>Mở Chứng Nhận Đại Sứ</span>
              </button>
            ) : (
              <button
                onClick={() => {
                  sounds.playClick();
                  onOpenProfile();
                }}
                className="flex items-center gap-2 bg-white text-[#F27024] hover:bg-orange-50 font-black px-5 py-3.5 rounded-2xl shadow-lg transition transform hover:-translate-y-0.5 text-sm shrink-0 cursor-pointer"
              >
                <UserPlus className="w-5 h-5 text-[#F27024]" />
                <span>Đăng Nhập Để Ghi Danh</span>
              </button>
            )}
          </div>

        </div>

        {/* User Stats Snapshot */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-6 border-t border-white/20 text-center">
          <div className="p-3 rounded-2xl bg-white/10 backdrop-blur-xs">
            <div className="text-[11px] text-orange-100 font-bold uppercase">Xếp Hạng Toàn Trường</div>
            <div className="text-xl font-black text-amber-300 font-display">{userRank ? `#${userRank}` : 'Chưa xếp hạng'}</div>
          </div>
          <div className="p-3 rounded-2xl bg-white/10 backdrop-blur-xs">
            <div className="text-[11px] text-orange-100 font-bold uppercase">Tổng Điểm XP</div>
            <div className="text-xl font-black text-white font-display">⭐ {profile ? profile.totalXP : 0}</div>
          </div>
          <div className="p-3 rounded-2xl bg-white/10 backdrop-blur-xs">
            <div className="text-[11px] text-orange-100 font-bold uppercase">Huy Hiệu Đạt Được</div>
            <div className="text-xl font-black text-emerald-300 font-display">{profile ? profile.unlockedBadgeIds.length : 0} / {BADGES_DATA.length}</div>
          </div>
          <div className="p-3 rounded-2xl bg-white/10 backdrop-blur-xs">
            <div className="text-[11px] text-orange-100 font-bold uppercase">Học Sinh Hiện Tại</div>
            <div className="text-xs sm:text-sm font-black text-amber-200 truncate mt-1">
              {profile ? `${profile.name} (${profile.className})` : 'Khách vãng lai'}
            </div>
          </div>
        </div>
      </div>

      {/* Main Tabs Navigation */}
      <div className="flex border-b border-slate-200">
        <button
          onClick={() => {
            sounds.playClick();
            setActiveTab('leaderboard');
          }}
          className={`pb-4 px-6 text-sm font-black transition-all border-b-2 flex items-center gap-2 cursor-pointer ${
            activeTab === 'leaderboard'
              ? 'border-[#F27024] text-[#F27024]'
              : 'border-transparent text-slate-500 hover:text-slate-700'
          }`}
        >
          <Trophy className="w-4 h-4" />
          <span>Bảng Xếp Hạng Toàn Trường</span>
        </button>

        <button
          onClick={() => {
            sounds.playClick();
            setActiveTab('badges');
          }}
          className={`pb-4 px-6 text-sm font-black transition-all border-b-2 flex items-center gap-2 cursor-pointer ${
            activeTab === 'badges'
              ? 'border-[#F27024] text-[#F27024]'
              : 'border-transparent text-slate-500 hover:text-slate-700'
          }`}
        >
          <Award className="w-4 h-4" />
          <span>Bộ Sưu Tập 10 Huy Hiệu FPT</span>
        </button>
      </div>

      {/* 1. LEADERBOARD TAB */}
      {activeTab === 'leaderboard' && (
        <div className="space-y-6">
          
          {/* Grade Filter Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-black text-slate-400 uppercase tracking-wider mr-1">Khối Lớp:</span>
              <button
                onClick={() => setLeaderboardFilter('all')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                  leaderboardFilter === 'all'
                    ? 'bg-[#F27024] text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                Toàn Trường
              </button>
              {(Object.keys(GRADES_DATA) as GradeLevel[]).map(gKey => (
                <button
                  key={gKey}
                  onClick={() => setLeaderboardFilter(gKey)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                    leaderboardFilter === gKey
                      ? 'bg-[#F27024] text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {GRADES_DATA[gKey].shortName}
                </button>
              ))}
            </div>

            <div className="text-xs text-slate-500 font-medium">
              Cập nhật trực tiếp điểm số & huy hiệu thời gian thực
            </div>
          </div>

          {/* Top 3 Podium (If viewing all or sufficient data) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
            {filteredLeaderboard.slice(0, 3).map((st, i) => {
              const isCurrentUser = st.id === 'user-current';
              const podiumColors = [
                'from-amber-400 to-yellow-500 border-amber-300 shadow-amber-100', // Rank 1
                'from-slate-300 to-slate-400 border-slate-200 shadow-slate-100',   // Rank 2
                'from-amber-600 to-amber-700 border-amber-500 shadow-amber-100',   // Rank 3
              ];
              const medals = ['🥇 Quán Quân', '🥈 Á Quân', '🥉 Hạng Ba'];

              return (
                <div
                  key={st.id}
                  className={`relative rounded-3xl p-6 border-2 transition-all flex flex-col items-center text-center ${
                    isCurrentUser ? 'bg-orange-50/80 border-[#F27024] shadow-lg ring-2 ring-orange-300' : 'bg-white border-slate-200 shadow-sm'
                  }`}
                >
                  <span className={`text-[11px] font-black uppercase px-3 py-1 rounded-full text-white bg-gradient-to-r ${podiumColors[i]} shadow-xs mb-3`}>
                    {medals[i]}
                  </span>

                  <div className="w-16 h-16 rounded-2xl bg-orange-100 flex items-center justify-center text-3xl mb-2 shadow-inner">
                    {st.gender === 'female' ? '👧' : '👦'}
                  </div>

                  <h3 className="font-black text-base text-slate-800">
                    {st.name} {isCurrentUser && <span className="text-xs text-[#F27024]">(Bạn)</span>}
                  </h3>
                  <p className="text-xs font-bold text-slate-400 mt-0.5">Lớp {st.className}</p>

                  <div className="mt-4 pt-4 border-t border-slate-100 w-full flex items-center justify-between text-xs font-bold">
                    <span className="text-slate-500">🎖️ {st.badgeCount} Huy hiệu</span>
                    <span className="text-[#F27024] font-black text-sm">⭐ {st.xp.toLocaleString()} XP</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Full Ranked List Table */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="divide-y divide-slate-100">
              {filteredLeaderboard.map((student) => {
                const isCurrent = student.id === 'user-current';
                return (
                  <div
                    key={student.id}
                    className={`flex items-center justify-between p-4 sm:p-5 transition ${
                      isCurrent ? 'bg-orange-50/90 font-bold' : 'hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-3 sm:gap-4">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-black shrink-0 ${
                        student.rank === 1 ? 'bg-amber-400 text-slate-900 shadow-xs' :
                        student.rank === 2 ? 'bg-slate-300 text-slate-900' :
                        student.rank === 3 ? 'bg-amber-600 text-white' :
                        'bg-slate-100 text-slate-600'
                      }`}>
                        {student.rank}
                      </div>

                      <div className="w-10 h-10 rounded-2xl bg-orange-100 flex items-center justify-center text-xl shrink-0">
                        {student.gender === 'female' ? '👧' : '👦'}
                      </div>

                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-black text-slate-800">
                            {student.name}
                          </span>
                          {isCurrent && (
                            <span className="bg-[#F27024] text-white text-[10px] font-black px-2 py-0.2 rounded-full uppercase">
                              Bạn
                            </span>
                          )}
                        </div>
                        <span className="text-xs text-slate-400 font-semibold">Lớp {student.className}</span>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="text-sm font-black text-[#F27024]">
                        ⭐ {student.xp.toLocaleString()} XP
                      </div>
                      <div className="text-[11px] text-slate-400 font-semibold">
                        🎖️ {student.badgeCount} Huy hiệu
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      )}

      {/* 2. BADGES GALLERY TAB */}
      {activeTab === 'badges' && (
        <div className="space-y-6">
          
          {/* Badge Filter Pills */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-black text-slate-400 uppercase tracking-wider mr-1">Bộ lọc:</span>
            {[
              { id: 'all', label: `Tất Cả (${BADGES_DATA.length})` },
              { id: 'unlocked', label: `Đã Đạt (${unlockedBadgeIds.length})` },
              { id: 'locked', label: `Chưa Mở (${BADGES_DATA.length - unlockedBadgeIds.length})` },
            ].map(f => (
              <button
                key={f.id}
                onClick={() => {
                  sounds.playClick();
                  setBadgeFilter(f.id as any);
                }}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                  badgeFilter === f.id
                    ? 'bg-[#F27024] text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Badges Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredBadges.map((badge) => {
              const isUnlocked = unlockedBadgeIds.includes(badge.id);

              return (
                <div
                  key={badge.id}
                  className={`p-6 rounded-3xl border transition-all flex items-start gap-4 ${
                    isUnlocked 
                      ? 'bg-white border-amber-300 ring-1 ring-amber-200 shadow-md' 
                      : 'bg-slate-50 border-slate-200 opacity-60'
                  }`}
                >
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-3xl shrink-0 shadow-inner ${
                    isUnlocked ? 'bg-gradient-to-tr from-amber-100 to-orange-100 border border-amber-300' : 'bg-slate-200 text-slate-400'
                  }`}>
                    {isUnlocked ? badge.icon : <Lock className="w-6 h-6 text-slate-400" />}
                  </div>

                  <div className="space-y-1 flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-sm text-slate-800">
                        {badge.title}
                      </h3>
                      <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-md ${
                        badge.rarity === 'legendary' ? 'bg-purple-100 text-purple-700' :
                        badge.rarity === 'epic' ? 'bg-indigo-100 text-indigo-700' :
                        badge.rarity === 'rare' ? 'bg-sky-100 text-sky-700' : 'bg-slate-200 text-slate-700'
                      }`}>
                        {badge.rarity}
                      </span>
                    </div>

                    <p className="text-xs text-slate-500 leading-relaxed">
                      {badge.description}
                    </p>

                    <div className="pt-2 text-[11px] font-bold">
                      {isUnlocked ? (
                        <span className="text-emerald-600 flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Đã mở khóa</span>
                        </span>
                      ) : (
                        <span className="text-slate-400">
                          Yêu cầu: ≥ {badge.requiredXP} XP
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      )}

    </div>
  );
};
