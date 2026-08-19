import React, { useState } from 'react';
import { StudentProfile, AnonymousReport, GradeLevel } from '../types';
import { sounds } from '../utils/audio';
import { MessageSquare, Send, X, ShieldCheck, CheckCircle2, Lock, AlertTriangle } from 'lucide-react';

interface ReportBoxModalProps {
  profile: StudentProfile | null;
  onClose: () => void;
  onSubmitReport: (report: AnonymousReport) => void;
}

export const ReportBoxModal: React.FC<ReportBoxModalProps> = ({
  profile,
  onClose,
  onSubmitReport
}) => {
  const [grade, setGrade] = useState<GradeLevel>(profile?.grade || 'grade-6');
  const [className, setClassName] = useState(profile?.className || '6A1');
  const [type, setType] = useState('Bạo lực mạng & Tẩy chay group');
  const [urgency, setUrgency] = useState<'low' | 'medium' | 'high' | 'critical'>('medium');
  const [description, setDescription] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim()) return;

    sounds.playCorrect();
    const newReport: AnonymousReport = {
      id: 'rep-' + Date.now(),
      timestamp: new Date().toISOString().replace('T', ' ').slice(0, 16),
      grade,
      className: className.trim().toUpperCase() || 'Ẩn danh',
      gender: profile?.gender || 'other',
      type,
      description: description.trim(),
      urgency,
      status: 'pending'
    };

    onSubmitReport(newReport);
    setIsSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-orange-200 my-6 animate-scaleUp">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-sky-100 text-sky-600 flex items-center justify-center text-2xl shadow-xs">
              📮
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h3 className="font-extrabold text-base sm:text-lg text-slate-900 font-display">
                  Hộp Thư Thấu Cảm Ẩn Danh
                </h3>
                <span className="bg-emerald-100 text-emerald-800 text-[10px] font-extrabold px-2 py-0.5 rounded-full flex items-center gap-0.5">
                  <Lock className="w-2.5 h-2.5" />
                  <span>Bảo mật 100%</span>
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Gửi thông tin an toàn đến Phòng Tham vấn Tâm lý FPT School
              </p>
            </div>
          </div>

          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 rounded-xl">
            <X className="w-5 h-5" />
          </button>
        </div>

        {isSubmitted ? (
          <div className="py-8 text-center space-y-4 animate-fadeIn">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-3xl mx-auto">
              ✅
            </div>
            <h4 className="text-xl font-extrabold text-slate-900 font-display">
              Thông Tin Đã Được Tiếp Nhận An Toàn!
            </h4>
            <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
              Cảm ơn sự dũng cảm của bạn. Thầy Cô và Ban Giám hiệu FPT School đã tiếp nhận và sẽ có biện pháp xác minh, can thiệp kịp thời bảo vệ an toàn cho các bạn học sinh.
            </p>
            <button
              onClick={onClose}
              className="bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs px-6 py-3 rounded-2xl transition shadow-md"
            >
              Đóng hộp thư
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 mt-5 text-xs">
            
            <div className="p-3 rounded-2xl bg-sky-50 border border-sky-100 text-sky-950 flex items-start gap-2 text-xs">
              <ShieldCheck className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
              <span>
                Thư này được bảo mật tuyệt đối. Bạn có thể gửi ẩn danh để phản ánh sự việc của chính mình hoặc của bạn bè trong trường.
              </span>
            </div>

            {/* Grade & Class */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">Khối Lớp</label>
                <select
                  value={grade}
                  onChange={(e) => setGrade(e.target.value as GradeLevel)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white font-medium focus:ring-2 focus:ring-orange-500 focus:outline-none"
                >
                  <option value="grade-6">Khối 6</option>
                  <option value="grade-7">Khối 7</option>
                  <option value="grade-8">Khối 8</option>
                  <option value="grade-9">Khối 9</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">Lớp Học (Tùy chọn)</label>
                <input
                  type="text"
                  value={className}
                  onChange={(e) => setClassName(e.target.value)}
                  placeholder="Ví dụ: 7A2, 8A1"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 font-medium focus:ring-2 focus:ring-orange-500 focus:outline-none uppercase"
                />
              </div>
            </div>

            {/* Type of Incident */}
            <div>
              <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">Dạng Vấn Đề Gặp Phải</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white font-medium focus:ring-2 focus:ring-orange-500 focus:outline-none"
              >
                <option value="Bạo lực mạng & Tẩy chay group">Bạo lực mạng & Tẩy chay trên Group chat / Mạng xã hội</option>
                <option value="Châm chọc ngoại hình & Bắt nạt lời nói">Châm chọc ngoại hình (Body Shaming) & Bạo lực lời nói</option>
                <option value="Bạo lực thể chất & Đe dọa đánh nhau">Bạo lực thể chất & Đe dọa đánh nhau</option>
                <option value="Trấn lột & Tống tiền">Bắt nộp tiền bảo kê / Trấn lột đồ dùng</option>
                <option value="Áp lực nhóm & Cô lập học đường">Áp lực nhóm & Bị cô lập kéo dài</option>
                <option value="Khác">Vấn đề tâm lý / Băn khoăn khác</option>
              </select>
            </div>

            {/* Urgency */}
            <div>
              <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">Mức Độ Khẩn Cấp</label>
              <div className="grid grid-cols-4 gap-2">
                {[
                  { id: 'low', label: 'Bình thường', color: 'border-slate-200 text-slate-700' },
                  { id: 'medium', label: 'Cần chú ý', color: 'border-amber-300 text-amber-800 bg-amber-50' },
                  { id: 'high', label: 'Khẩn thiết', color: 'border-orange-400 text-orange-800 bg-orange-50' },
                  { id: 'critical', label: 'Khẩn cấp 24/7', color: 'border-red-400 text-red-800 bg-red-50' },
                ].map((u) => (
                  <button
                    type="button"
                    key={u.id}
                    onClick={() => setUrgency(u.id as any)}
                    className={`py-2 px-1 rounded-xl border text-center font-bold text-[11px] transition ${
                      urgency === u.id ? 'ring-2 ring-orange-500 bg-orange-100 text-orange-950' : 'border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {u.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                Chi Tiết Sự Việc (Địa điểm, thời gian, mô tả sự việc...)
              </label>
              <textarea
                required
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Hãy chia sẻ những gì bạn chứng kiến hoặc trải qua một cách chân thực nhất..."
                className="w-full p-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-orange-500 focus:outline-none leading-relaxed font-medium"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white font-extrabold py-3 px-4 rounded-2xl shadow-md transition flex items-center justify-center gap-2 text-xs sm:text-sm"
              >
                <Send className="w-4 h-4" />
                <span>Gửi Báo Cáo Ẩn Danh Đến Thầy Cô FPT</span>
              </button>
            </div>

          </form>
        )}

      </div>
    </div>
  );
};
