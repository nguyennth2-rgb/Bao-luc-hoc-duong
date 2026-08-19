import React from 'react';
import { StudentProfile } from '../types';
import { GRADES_DATA } from '../data/grades';
import { sounds } from '../utils/audio';
import { Award, Printer, X, ShieldCheck, Sparkles, CheckCircle2 } from 'lucide-react';

interface CertificateModalProps {
  profile: StudentProfile;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  profile,
  onClose
}) => {
  const gradeInfo = GRADES_DATA[profile.grade];
  const currentDate = new Date().toLocaleDateString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  });

  const handlePrint = () => {
    sounds.playClick();
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-3xl w-full p-6 sm:p-10 shadow-2xl border-4 border-orange-400 my-6 relative animate-scaleUp">
        
        {/* Close Button & Print CTA */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 print:hidden">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
            <Award className="w-4 h-4 text-orange-500" />
            <span>Chứng Nhận Danh Dự FPT School</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs px-4 py-2 rounded-xl shadow-sm transition"
            >
              <Printer className="w-4 h-4" />
              <span>In / Lưu PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-slate-600 rounded-xl"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Certificate Printable Canvas */}
        <div className="mt-6 p-8 sm:p-12 border-8 border-double border-orange-300 rounded-2xl bg-gradient-to-b from-orange-50/40 via-white to-orange-50/30 text-center relative overflow-hidden">
          
          {/* FPT School Watermark */}
          <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none text-9xl select-none font-black">
            FPT
          </div>

          {/* Certificate Header */}
          <div className="flex flex-col items-center space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-4xl">🐸</span>
              <div className="text-left">
                <div className="text-xs font-black tracking-widest text-orange-600 uppercase">HỆ THỐNG TRƯỜNG PHỔ THÔNG FPT</div>
                <div className="text-[10px] font-bold text-slate-400 uppercase">FPT SCHOOL MIDDLE SCHOOL PROGRAM</div>
              </div>
            </div>

            <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full my-2" />

            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight font-display uppercase">
              CHỨNG NHẬN ĐẠI SỨ HỌC ĐƯỜNG
            </h1>
            <p className="text-xs font-bold text-orange-700 uppercase tracking-widest">
              CHUNG TAY NÓI KHÔNG VỚI BẠO LỰC HỌC ĐƯỜNG
            </p>
          </div>

          {/* Certificate Body */}
          <div className="my-8 space-y-4">
            <p className="text-xs sm:text-sm text-slate-500 italic">
              Chứng nhận này được trao tặng một cách trang trọng cho:
            </p>

            <div className="text-2xl sm:text-3xl font-black text-orange-600 font-display tracking-wide uppercase border-b-2 border-orange-200 pb-2 max-w-md mx-auto">
              {profile.name}
            </div>

            <div className="text-xs sm:text-sm font-semibold text-slate-700">
              Học sinh Lớp <strong className="text-slate-900 font-extrabold">{profile.className}</strong> • {gradeInfo.name}
            </div>

            <p className="text-xs sm:text-sm text-slate-600 max-w-xl mx-auto leading-relaxed pt-2">
              Đã hoàn thành xuất sắc chương trình giáo dục tương tác, nắm vững kỹ năng nhận diện hành vi bạo lực, ứng dụng mô hình 4D can thiệp an toàn và cam kết lan tỏa tinh thần <strong className="text-orange-600">Tôn Trọng – Đổi Mới – Đồng Đội</strong> tại FPT School.
            </p>
          </div>

          {/* Score & Badges Pill */}
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-bold text-slate-700 bg-white/80 py-2.5 px-6 rounded-2xl border border-orange-200 inline-flex shadow-xs">
            <span>⭐ Điểm Tích Lũy: <strong className="text-orange-600">{profile.totalXP} XP</strong></span>
            <span>•</span>
            <span>🎖️ Huy Hiệu Đạt Được: <strong className="text-emerald-600">{profile.unlockedBadgeIds.length}</strong></span>
            <span>•</span>
            <span>🛡️ Cấp Độ: <strong className="text-indigo-600">Đại Sứ Hòa Bình</strong></span>
          </div>

          {/* Signature & Seal Row */}
          <div className="mt-12 pt-6 grid grid-cols-2 gap-8 text-xs">
            <div className="text-left">
              <div className="font-bold text-slate-500">Mã Chứng Nhận:</div>
              <div className="font-mono text-slate-700 font-extrabold">FPT-ANTI-BULLY-{profile.className}-{profile.totalXP}</div>
              <div className="text-[10px] text-slate-400 mt-1">Ngày cấp: {currentDate}</div>
            </div>

            <div className="text-right flex flex-col items-end">
              <div className="font-bold text-slate-800">BAN GIÁM HIỆU & PHÒNG TÂM LÝ</div>
              <div className="text-[11px] text-orange-600 font-semibold italic">Trường Phổ Thông FPT</div>
              <div className="w-16 h-16 rounded-full border-2 border-red-500 text-red-600 flex items-center justify-center text-[10px] font-black uppercase rotate-[-12deg] mt-2 shadow-xs bg-red-50/50">
                FPT CARE<br/>ĐÃ DUYỆT
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
