import { GradeLevel, Gender } from '../types';

export interface GradeInfo {
  id: GradeLevel;
  name: string;
  shortName: string;
  tagline: string;
  ageGroup: string;
  color: string;
  borderColor: string;
  bgLight: string;
  textColor: string;
  focusTheme: string;
  keyTopics: string[];
  mascotGreeting: string;
}

export const GRADES_DATA: Record<GradeLevel, GradeInfo> = {
  'grade-6': {
    id: 'grade-6',
    name: 'Khối 6 (Lớp 6)',
    shortName: 'Lớp 6',
    tagline: 'Bước vào môi trường mới – Hòa đồng & Tôn trọng bạn mới',
    ageGroup: '11 - 12 tuổi',
    color: 'from-amber-500 to-orange-500',
    borderColor: 'border-orange-300',
    bgLight: 'bg-orange-50',
    textColor: 'text-orange-600',
    focusTheme: 'Làm quen bạn mới, tránh bè phái cô lập, ứng xử khi bị trêu chọc danh xưng, ngoại hình',
    keyTopics: [
      'Hòa nhập môi trường cấp 2',
      'Phân biệt trêu vui vs châm chọc ác ý',
      'Dũng cảm nói với thầy cô',
      'Xây dựng tình bạn tích cực'
    ],
    mascotGreeting: 'Chào tân binh FPTer Lớp 6! Hãy cùng Cóc FPT xây dựng tình bạn rực rỡ và nói KHÔNG với bắt nạt ngay từ năm học đầu tiên nhé!'
  },
  'grade-7': {
    id: 'grade-7',
    name: 'Khối 7 (Lớp 7)',
    shortName: 'Lớp 7',
    tagline: 'Vượt qua áp lực nhóm – Nhận diện trêu chọc quá đà',
    ageGroup: '12 - 13 tuổi',
    color: 'from-orange-500 to-red-500',
    borderColor: 'border-red-300',
    bgLight: 'bg-red-50',
    textColor: 'text-red-600',
    focusTheme: 'Nhận diện áp lực bạn bè (peer pressure), bạo lực ngôn từ, tẩy chay ngầm trong nhóm chơi',
    keyTopics: [
      'Từ chối lời rủ rê tiêu cực',
      'Chặn đứng bạo lực tinh thần & cô lập',
      'Kỹ năng lắng nghe và đồng cảm',
      'Bảo vệ bạn yếu thế'
    ],
    mascotGreeting: 'Chào bạn Lớp 7 FPT School! Hãy rèn luyện sự vững vàng để không bị cuốn vào áp lực nhóm tiêu cực nhé!'
  },
  'grade-8': {
    id: 'grade-8',
    name: 'Khối 8 (Lớp 8)',
    shortName: 'Lớp 8',
    tagline: 'Lá chắn không gian mạng – Tâm sinh lý & Ứng xử văn minh',
    ageGroup: '13 - 14 tuổi',
    color: 'from-blue-500 to-indigo-600',
    borderColor: 'border-blue-300',
    bgLight: 'bg-blue-50',
    textColor: 'text-blue-600',
    focusTheme: 'Phòng chống bạo lực mạng (Cyberbullying), lan truyền tin đồn thất thiệt, bảo vệ hình ảnh cá nhân',
    keyTopics: [
      'Ứng xử văn minh trên Facebook/TikTok/Zalo',
      'Xử lý khi bị bôi nhọ trên mạng',
      'Tôn trọng sự riêng tư và ngoại hình',
      'Kiểm soát cảm xúc bốc đồng tuổi dậy thì'
    ],
    mascotGreeting: 'Chào các bạn Lớp 8! Không gian mạng FPT luôn cần những công dân văn minh, tôn trọng và an toàn!'
  },
  'grade-9': {
    id: 'grade-9',
    name: 'Khối 9 (Lớp 9)',
    shortName: 'Lớp 9',
    tagline: 'Vững vàng trước áp lực – Thủ lĩnh học đường hòa bình',
    ageGroup: '14 - 15 tuổi',
    color: 'from-emerald-500 to-teal-600',
    borderColor: 'border-emerald-300',
    bgLight: 'bg-emerald-50',
    textColor: 'text-emerald-600',
    focusTheme: 'Giải quyết mâu thuẫn chín chắn, phòng ngừa bạo lực thể chất/băng nhóm, ứng phó áp lực thi cử',
    keyTopics: [
      'Kỹ năng đàm phán hóa giải xung đột',
      'Trách nhiệm pháp lý & nội quy học đường',
      'Trở thành Người can thiệp thông thái (Upstander)',
      'Hỗ trợ tinh thần đồng đội vượt kỳ thi'
    ],
    mascotGreeting: 'Chào anh chị Lớp 9 FPT! Là những đàn anh đàn chị, các bạn chính là những Đại sứ dẫn dắt văn hóa học đường hòa bình!'
  }
};

export interface AvatarOption {
  id: string;
  name: string;
  gender: Gender;
  emoji: string;
  title: string;
  color: string;
}

export const AVATAR_OPTIONS: AvatarOption[] = [
  { id: 'frog-brave', name: 'Cóc FPT Dũng Cảm', gender: 'other', emoji: '🐸', title: 'Hiệp Sĩ Áo Cam', color: 'bg-orange-100 border-orange-400 text-orange-700' },
  { id: 'frog-kind', name: 'Cóc FPT Thấu Cảm', gender: 'other', emoji: '💚', title: 'Sứ Giả Hòa Bình', color: 'bg-emerald-100 border-emerald-400 text-emerald-700' },
  { id: 'boy-active', name: 'Nam Sinh Năng Động', gender: 'male', emoji: '👦', title: 'Đồng Đội Vững Vàng', color: 'bg-blue-100 border-blue-400 text-blue-700' },
  { id: 'boy-cool', name: 'Nam Sinh Điềm Tĩnh', gender: 'male', emoji: '🧑‍💻', title: 'Chiến Binh Số FPT', color: 'bg-indigo-100 border-indigo-400 text-indigo-700' },
  { id: 'girl-bright', name: 'Nữ Sinh Tự Tin', gender: 'female', emoji: '👧', title: 'Ngọn Đuốc Tình Bạn', color: 'bg-rose-100 border-rose-400 text-rose-700' },
  { id: 'girl-gentle', name: 'Nữ Sinh Ấm Áp', gender: 'female', emoji: '👩‍🎨', title: 'Trái Tim Gắn Kết', color: 'bg-amber-100 border-amber-400 text-amber-700' },
  { id: 'fox-smart', name: 'Cáo FPT Thông Thái', gender: 'other', emoji: '🦊', title: 'Bậc Thầy Kỹ Năng', color: 'bg-orange-100 border-orange-500 text-orange-800' },
  { id: 'owl-wise', name: 'Cú Vàng Trí Tuệ', gender: 'other', emoji: '🦉', title: 'Lắng Nghe & Thấu Suốt', color: 'bg-purple-100 border-purple-400 text-purple-700' }
];
