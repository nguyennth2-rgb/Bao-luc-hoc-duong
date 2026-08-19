import { LeaderboardEntry, AnonymousReport } from '../types';

export const INITIAL_LEADERBOARD: LeaderboardEntry[] = [
  { id: 'lb-1', name: 'Nguyễn Hoàng Minh', className: '8A1', grade: 'grade-8', gender: 'male', avatarId: 'boy-cool', xp: 2450, badgeCount: 9, rank: 1 },
  { id: 'lb-2', name: 'Trần Lê Khánh Vy', className: '7A2', grade: 'grade-7', gender: 'female', avatarId: 'girl-bright', xp: 2320, badgeCount: 8, rank: 2 },
  { id: 'lb-3', name: 'Phạm Đức Anh', className: '9A1', grade: 'grade-9', gender: 'male', avatarId: 'boy-active', xp: 2180, badgeCount: 8, rank: 3 },
  { id: 'lb-4', name: 'Vũ Hà My', className: '6A1', grade: 'grade-6', gender: 'female', avatarId: 'girl-gentle', xp: 1950, badgeCount: 7, rank: 4 },
  { id: 'lb-5', name: 'Lê Gia Bảo', className: '8A3', grade: 'grade-8', gender: 'male', avatarId: 'frog-brave', xp: 1890, badgeCount: 7, rank: 5 },
  { id: 'lb-6', name: 'Đặng Ngọc Linh', className: '6A2', grade: 'grade-6', gender: 'female', avatarId: 'frog-kind', xp: 1750, badgeCount: 6, rank: 6 },
  { id: 'lb-7', name: 'Bùi Tuấn Kiệt', className: '9A2', grade: 'grade-9', gender: 'male', avatarId: 'fox-smart', xp: 1680, badgeCount: 6, rank: 7 },
  { id: 'lb-8', name: 'Ngô Thảo Nguyên', className: '7A1', grade: 'grade-7', gender: 'female', avatarId: 'owl-wise', xp: 1540, badgeCount: 5, rank: 8 },
  { id: 'lb-9', name: 'Dương Quang Huy', className: '8A2', grade: 'grade-8', gender: 'male', avatarId: 'boy-active', xp: 1420, badgeCount: 5, rank: 9 },
  { id: 'lb-10', name: 'Hoàng Bảo Trâm', className: '6A3', grade: 'grade-6', gender: 'female', avatarId: 'girl-bright', xp: 1350, badgeCount: 5, rank: 10 },
];

export const INITIAL_REPORTS: AnonymousReport[] = [
  {
    id: 'rep-01',
    timestamp: '2026-08-17 14:30',
    grade: 'grade-7',
    className: '7A2',
    gender: 'female',
    type: 'Bạo lực mạng & Tẩy chay',
    description: 'Em thấy trong group chat kín của lớp có một số bạn lập album ảnh chế giễu bạn T. và nhắn tin cô lập bạn ấy trong giờ ăn trưa.',
    urgency: 'high',
    status: 'reviewed',
    teacherNotes: 'GVCN 7A2 đã nắm thông tin, đang phối hợp chuyên viên tâm lý hẹn gặp nhóm học sinh vào sáng thứ Năm.'
  },
  {
    id: 'rep-02',
    timestamp: '2026-08-18 09:15',
    grade: 'grade-8',
    className: '8A1',
    gender: 'male',
    type: 'Châm chọc ngoại hình & Bắt nạt lời nói',
    description: 'Tại hành lang tầng 2 giờ ra chơi, có bạn thường xuyên bị chặn đường đặt biệt danh xúc phạm về cân nặng.',
    urgency: 'medium',
    status: 'pending',
    teacherNotes: 'Đã giao cho Giám thị tầng 2 tăng cường quan sát ca ra chơi 9h30.'
  },
  {
    id: 'rep-03',
    timestamp: '2026-08-18 11:45',
    grade: 'grade-9',
    className: '9A3',
    gender: 'other',
    type: 'Áp lực thi cử & Bất đồng nhóm',
    description: 'Nhóm làm đồ án tốt nghiệp có xung đột gay gắt, một bạn nam đe dọa sẽ chặn đường bạn kia lúc tan học.',
    urgency: 'critical',
    status: 'pending',
    teacherNotes: 'Cần Ban Giám hiệu và Bảo vệ trường giữ an toàn cổng lúc 16h45.'
  },
  {
    id: 'rep-04',
    timestamp: '2026-08-16 16:00',
    grade: 'grade-6',
    className: '6A1',
    gender: 'male',
    type: 'Giấu đồ dùng học tập',
    description: 'Bạn em bị giấu hộp bút và vở bài tập vào ngăn tủ cuối lớp nhiều lần.',
    urgency: 'low',
    status: 'resolved',
    teacherNotes: 'GVCN đã nhắc nhở chung toàn lớp về tôn trọng đồ dùng của bạn, các bạn đã xin lỗi và trả lại đồ.'
  }
];

export interface SchoolAnalytics {
  totalStudentsCompleted: number;
  avgScore: number;
  riskTopics: { topic: string; score: number; studentStrugglingPct: number }[];
  gradeStats: Record<string, { total: number; avgScore: number; completionRate: number }>;
  genderStats: {
    male: { total: number; avgScore: number; topConcern: string };
    female: { total: number; avgScore: number; topConcern: string };
    other: { total: number; avgScore: number; topConcern: string };
  };
}

export const MOCK_ANALYTICS: SchoolAnalytics = {
  totalStudentsCompleted: 842,
  avgScore: 88.5,
  riskTopics: [
    { topic: 'Bạo lực mạng & Group anti', score: 74, studentStrugglingPct: 38 },
    { topic: 'Kỹ năng Can thiệp 4D (Bystander)', score: 81, studentStrugglingPct: 29 },
    { topic: 'Phân biệt trêu đùa vs Bắt nạt', score: 86, studentStrugglingPct: 22 },
    { topic: 'Xử lý bạo lực thể chất & Tống tiền', score: 92, studentStrugglingPct: 14 },
    { topic: 'Tìm kiếm trợ giúp người lớn / 111', score: 95, studentStrugglingPct: 8 },
  ],
  gradeStats: {
    'grade-6': { total: 220, avgScore: 89.2, completionRate: 94 },
    'grade-7': { total: 215, avgScore: 87.4, completionRate: 91 },
    'grade-8': { total: 205, avgScore: 86.8, completionRate: 88 },
    'grade-9': { total: 202, avgScore: 90.5, completionRate: 95 },
  },
  genderStats: {
    male: { total: 430, avgScore: 87.8, topConcern: 'Thách thức thể chất & Gaming toxicity' },
    female: { total: 392, avgScore: 89.4, topConcern: 'Tẩy chay ngầm & Tin đồn mạng xã hội' },
    other: { total: 20, avgScore: 88.0, topConcern: 'Tôn trọng bản sắc & An toàn tâm lý' }
  }
};
