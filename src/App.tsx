import React, { useState, useEffect } from 'react';
import { 
  StudentProfile, 
  AppView, 
  GameType, 
  Badge, 
  AnonymousReport,
  Gender,
  GradeLevel
} from './types';
import { BADGES_DATA } from './data/badges';
import { INITIAL_REPORTS } from './data/mockLeaderboard';
import { sounds } from './utils/audio';

// Components
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { GameHub } from './components/GameHub';
import { ProfileSelector } from './components/ProfileSelector';
import { ScenarioGame } from './components/games/ScenarioGame';
import { RadarGame } from './components/games/RadarGame';
import { SpeedQuizGame } from './components/games/SpeedQuizGame';
import { MatchingGame } from './components/games/MatchingGame';
import { BystanderGame } from './components/games/BystanderGame';
import { AchievementsView } from './components/AchievementsView';
import { TeacherDashboard } from './components/TeacherDashboard';
import { GameResultModal } from './components/GameResultModal';
import { CertificateModal } from './components/CertificateModal';
import { CounselorAIModal } from './components/CounselorAIModal';
import { ReportBoxModal } from './components/ReportBoxModal';
import { SOSModal } from './components/SOSModal';
import { ShieldCheck, UserPlus, ArrowRight, Gamepad2 } from 'lucide-react';

const STORAGE_PROFILE_KEY = 'fpt_anti_bully_profile_v2';
const STORAGE_REPORTS_KEY = 'fpt_anti_bully_reports_v2';

export default function App() {
  // Navigation & View state
  const [currentView, setCurrentView] = useState<AppView>('home');
  const [pendingView, setPendingView] = useState<AppView | null>(null);

  // Student Profile state - NO FAKE USER DEFAULT!
  const [profile, setProfile] = useState<StudentProfile | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_PROFILE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        // If it was a mock user from old version, ignore it
        if (parsed && parsed.name && parsed.name !== 'FPTer Tân Binh') {
          return parsed;
        }
      }
    } catch (e) {
      console.error('Failed to load profile:', e);
    }
    return null;
  });

  // Anonymous Reports state for Teacher Dashboard & Hotline
  const [reports, setReports] = useState<AnonymousReport[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_REPORTS_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Failed to load reports:', e);
    }
    return INITIAL_REPORTS;
  });

  // Modal visibility states
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isCertificateModalOpen, setIsCertificateModalOpen] = useState(false);
  const [isCounselorModalOpen, setIsCounselorModalOpen] = useState(false);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [isSOSModalOpen, setIsSOSModalOpen] = useState(false);
  const [isSoundEnabled, setIsSoundEnabled] = useState(true);

  // Completed Game Result state
  const [lastGameResult, setLastGameResult] = useState<{
    gameType: GameType;
    score: number;
    maxScore: number;
    xpEarned: number;
    newBadgeUnlocked: Badge | null;
  } | null>(null);

  // Persist Profile
  useEffect(() => {
    if (profile) {
      localStorage.setItem(STORAGE_PROFILE_KEY, JSON.stringify(profile));
    }
  }, [profile]);

  // Persist Reports
  useEffect(() => {
    localStorage.setItem(STORAGE_REPORTS_KEY, JSON.stringify(reports));
  }, [reports]);

  // Open profile modal with optional game redirect target
  const handleOpenProfile = (targetView?: AppView) => {
    sounds.playClick();
    setPendingView(targetView || null);
    setIsProfileModalOpen(true);
  };

  // Handle saving registered/updated profile
  const handleSaveProfile = (newProfile: StudentProfile) => {
    setProfile(newProfile);
    setIsProfileModalOpen(false);
    sounds.playCorrect();

    if (pendingView) {
      setCurrentView(pendingView);
      setPendingView(null);
    }
  };

  // Handle direct login from Home card
  const handleDirectLogin = (newProfile: StudentProfile, targetGame?: AppView) => {
    setProfile(newProfile);
    sounds.playCorrect();
    if (targetGame) {
      setCurrentView(targetGame);
    }
  };

  // Handle logout / switch student
  const handleLogout = () => {
    sounds.playClick();
    localStorage.removeItem(STORAGE_PROFILE_KEY);
    setProfile(null);
    setCurrentView('home');
  };

  // Game completion handler
  const handleFinishGame = (
    gameType: GameType,
    score: number,
    maxScore: number,
    xpEarned: number
  ) => {
    if (!profile) return;

    const updatedXP = profile.totalXP + xpEarned;
    const prevScore = profile.gameScores[gameType] || 0;
    const updatedScore = Math.max(prevScore, score);

    // Check newly unlocked badges based on XP milestones or specific games
    let newlyUnlockedBadge: Badge | null = null;
    const updatedBadges = [...profile.unlockedBadgeIds];

    BADGES_DATA.forEach(badge => {
      if (!updatedBadges.includes(badge.id)) {
        if (updatedXP >= badge.requiredXP) {
          updatedBadges.push(badge.id);
          newlyUnlockedBadge = badge;
        }
      }
    });

    const updatedProfile: StudentProfile = {
      ...profile,
      totalXP: updatedXP,
      completedGameCount: profile.completedGameCount + 1,
      unlockedBadgeIds: updatedBadges,
      gameScores: {
        ...profile.gameScores,
        [gameType]: updatedScore
      }
    };

    setProfile(updatedProfile);
    setLastGameResult({
      gameType,
      score,
      maxScore,
      xpEarned,
      newBadgeUnlocked: newlyUnlockedBadge
    });
  };

  // Handle anonymous report submission
  const handleSubmitReport = (newReport: AnonymousReport) => {
    setReports(prev => [newReport, ...prev]);
  };

  // Handle updating report status from Teacher Dashboard
  const handleUpdateReportStatus = (
    id: string,
    status: 'pending' | 'reviewed' | 'resolved',
    notes?: string
  ) => {
    setReports(prev =>
      prev.map(r => (r.id === id ? { ...r, status, teacherNotes: notes || r.teacherNotes } : r))
    );
  };

  // Handle quick gender switcher from Header
  const handleQuickGenderChange = (gender: Gender) => {
    if (!profile) {
      handleOpenProfile();
      return;
    }
    sounds.playClick();
    setProfile(prev => prev ? { ...prev, gender } : null);
  };

  // Handle select grade
  const handleSelectGrade = (grade: GradeLevel) => {
    if (profile) {
      setProfile(prev => prev ? { ...prev, grade } : null);
    } else {
      handleOpenProfile('game-hub');
    }
  };

  // Helper render when student tries to play without logging in
  const renderLoginRequired = (targetGame: AppView) => (
    <div className="max-w-xl mx-auto my-12 bg-white rounded-3xl p-8 shadow-xl border-2 border-orange-200 text-center space-y-5">
      <div className="w-16 h-16 rounded-3xl bg-orange-100 text-[#F27024] flex items-center justify-center text-4xl mx-auto shadow-inner">
        🐸
      </div>
      <div>
        <h2 className="text-2xl font-black text-slate-800 font-display">
          Đăng Nhập Họ Tên Học Sinh
        </h2>
        <p className="text-sm text-slate-500 mt-1 font-medium">
          Vui lòng nhập họ tên thật và khối lớp để bắt đầu trò chơi, tích điểm thưởng và nhận huy hiệu vinh danh!
        </p>
      </div>
      <button
        onClick={() => handleOpenProfile(targetGame)}
        className="w-full bg-[#F27024] hover:bg-[#e05f15] text-white font-black py-4 px-6 rounded-2xl shadow-lg shadow-orange-200 transition transform hover:-translate-y-0.5 flex items-center justify-center gap-2 text-base cursor-pointer"
      >
        <UserPlus className="w-5 h-5" />
        <span>Nhập Họ Tên & Vào Chơi Ngay</span>
        <ArrowRight className="w-5 h-5" />
      </button>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans selection:bg-[#F27024] selection:text-white">
      
      {/* Universal Header */}
      <Header
        currentView={currentView}
        setCurrentView={setCurrentView}
        profile={profile}
        onOpenProfile={() => handleOpenProfile()}
        onLogout={handleLogout}
        onOpenCounselor={() => setIsCounselorModalOpen(true)}
        onOpenSOS={() => setIsSOSModalOpen(true)}
        onOpenReportBox={() => setIsReportModalOpen(true)}
        isSoundEnabled={isSoundEnabled}
        setIsSoundEnabled={setIsSoundEnabled}
        onQuickGenderChange={handleQuickGenderChange}
      />

      {/* Main View Router */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        
        {currentView === 'home' && (
          <HomeView
            profile={profile}
            setCurrentView={setCurrentView}
            onSelectGrade={handleSelectGrade}
            onOpenProfile={handleOpenProfile}
            onOpenCounselor={() => setIsCounselorModalOpen(true)}
            onOpenSOS={() => setIsSOSModalOpen(true)}
            onOpenReportBox={() => setIsReportModalOpen(true)}
            onDirectLogin={handleDirectLogin}
          />
        )}

        {currentView === 'game-hub' && (
          <GameHub
            profile={profile}
            setCurrentView={setCurrentView}
            onOpenProfile={handleOpenProfile}
            onOpenCertificate={() => setIsCertificateModalOpen(true)}
            onSelectGrade={handleSelectGrade}
          />
        )}

        {currentView === 'play-scenario' && (
          profile ? (
            <ScenarioGame
              profile={profile}
              onFinishGame={handleFinishGame}
              onBackToHub={() => setCurrentView('game-hub')}
            />
          ) : renderLoginRequired('play-scenario')
        )}

        {currentView === 'play-radar' && (
          profile ? (
            <RadarGame
              profile={profile}
              onFinishGame={handleFinishGame}
              onBackToHub={() => setCurrentView('game-hub')}
            />
          ) : renderLoginRequired('play-radar')
        )}

        {currentView === 'play-quiz' && (
          profile ? (
            <SpeedQuizGame
              profile={profile}
              onFinishGame={handleFinishGame}
              onBackToHub={() => setCurrentView('game-hub')}
            />
          ) : renderLoginRequired('play-quiz')
        )}

        {currentView === 'play-matching' && (
          profile ? (
            <MatchingGame
              profile={profile}
              onFinishGame={handleFinishGame}
              onBackToHub={() => setCurrentView('game-hub')}
            />
          ) : renderLoginRequired('play-matching')
        )}

        {currentView === 'play-bystander' && (
          profile ? (
            <BystanderGame
              profile={profile}
              onFinishGame={handleFinishGame}
              onBackToHub={() => setCurrentView('game-hub')}
            />
          ) : renderLoginRequired('play-bystander')
        )}

        {currentView === 'achievements' && (
          <AchievementsView
            profile={profile}
            setCurrentView={setCurrentView}
            onOpenCertificate={() => setIsCertificateModalOpen(true)}
            onOpenProfile={() => handleOpenProfile('achievements')}
          />
        )}

        {currentView === 'teacher-dashboard' && (
          <TeacherDashboard
            reports={reports}
            onUpdateReportStatus={handleUpdateReportStatus}
          />
        )}

      </main>

      {/* Footer */}
      <Footer
        onOpenCounselor={() => setIsCounselorModalOpen(true)}
        onOpenReport={() => setIsReportModalOpen(true)}
        onOpenSOS={() => setIsSOSModalOpen(true)}
      />

      {/* MODALS */}
      {/* 1. Profile Onboarding / Editor Modal */}
      {isProfileModalOpen && (
        <ProfileSelector
          currentProfile={profile}
          onSaveProfile={handleSaveProfile}
          onClose={() => setIsProfileModalOpen(false)}
        />
      )}

      {/* 2. Game Result Modal */}
      {lastGameResult && profile && (
        <GameResultModal
          gameType={lastGameResult.gameType}
          score={lastGameResult.score}
          maxScore={lastGameResult.maxScore}
          xpEarned={lastGameResult.xpEarned}
          newBadgeUnlocked={lastGameResult.newBadgeUnlocked}
          profile={profile}
          onReplay={() => {
            const currentType = lastGameResult.gameType;
            setLastGameResult(null);
            if (currentType === 'scenario') setCurrentView('play-scenario');
            if (currentType === 'radar') setCurrentView('play-radar');
            if (currentType === 'quiz') setCurrentView('play-quiz');
            if (currentType === 'matching') setCurrentView('play-matching');
            if (currentType === 'bystander') setCurrentView('play-bystander');
          }}
          onGoToHub={() => {
            setLastGameResult(null);
            setCurrentView('game-hub');
          }}
          onOpenCertificate={() => {
            setLastGameResult(null);
            setIsCertificateModalOpen(true);
          }}
        />
      )}

      {/* 3. Certificate Modal */}
      {isCertificateModalOpen && profile && (
        <CertificateModal
          profile={profile}
          onClose={() => setIsCertificateModalOpen(false)}
        />
      )}

      {/* 4. Counselor AI Modal */}
      {isCounselorModalOpen && (
        <CounselorAIModal
          profile={profile}
          onClose={() => setIsCounselorModalOpen(false)}
          onOpenSOS={() => {
            setIsCounselorModalOpen(false);
            setIsSOSModalOpen(true);
          }}
        />
      )}

      {/* 5. Anonymous Report Box Modal */}
      {isReportModalOpen && (
        <ReportBoxModal
          profile={profile}
          onClose={() => setIsReportModalOpen(false)}
          onSubmitReport={handleSubmitReport}
        />
      )}

      {/* 6. SOS Hotline Modal */}
      {isSOSModalOpen && (
        <SOSModal onClose={() => setIsSOSModalOpen(false)} />
      )}

    </div>
  );
}
