import React from 'react';
import { PhoneCall, Heart, Shield, Sparkles, MapPin, Mail, Award } from 'lucide-react';

interface FooterProps {
  onOpenSOS: () => void;
  onOpenCounselor: () => void;
  onOpenReportBox: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenSOS,
  onOpenCounselor,
  onOpenReportBox
}) => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-12 pb-8 border-t-4 border-orange-500 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Emergency Action Bar */}
        <div className="bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 rounded-3xl p-6 sm:p-8 text-white shadow-xl mb-12 -mt-20 relative z-20 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-3xl shadow-inner shrink-0 animate-bounce">
              🛡️
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-extrabold font-display">Bạn Cần Giúp Đỡ Ngay Lập Tức?</h3>
              <p className="text-orange-100 text-sm mt-1 max-w-xl">
                Không ai phải chịu đựng bạo lực một mình. Hãy liên hệ ngay với đường dây nóng bảo vệ trẻ em hoặc phòng Tâm lý học đường FPT.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto justify-end">
            <button
              onClick={onOpenSOS}
              className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-extrabold px-5 py-3 rounded-2xl shadow-lg transition transform hover:-translate-y-0.5 text-sm sm:text-base w-full sm:w-auto justify-center"
            >
              <PhoneCall className="w-5 h-5 animate-pulse" />
              <span>Gọi 111 (Miễn phí 24/7)</span>
            </button>
            <button
              onClick={onOpenReportBox}
              className="flex items-center gap-2 bg-white text-orange-600 hover:bg-orange-50 font-bold px-5 py-3 rounded-2xl shadow-md transition transform hover:-translate-y-0.5 text-sm sm:text-base w-full sm:w-auto justify-center"
            >
              <Mail className="w-5 h-5" />
              <span>Gửi thư ẩn danh</span>
            </button>
          </div>
        </div>

        {/* Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-slate-800">
          
          {/* Col 1: Brand & Philosophy */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2.5 mb-3">
              <span className="text-3xl">🐸</span>
              <span className="text-xl font-extrabold text-white font-display">FPT SCHOOL</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed mb-4">
              Hệ thống Trường Phổ thông FPT kiến tạo môi trường học tập giàu trải nghiệm, nơi mỗi học sinh được tôn trọng sự khác biệt và phát triển toàn diện trong an toàn, hạnh phúc.
            </p>
            <div className="flex items-center gap-2 text-xs font-semibold text-orange-400 bg-orange-950/60 border border-orange-800/60 px-3 py-2 rounded-xl">
              <Heart className="w-4 h-4 text-orange-400 shrink-0" />
              <span>Tôn trọng • Đổi mới • Đồng đội</span>
            </div>
          </div>

          {/* Col 2: Fast Resources */}
          <div>
            <h4 className="text-white font-bold text-base mb-4 flex items-center gap-2">
              <Shield className="w-4 h-4 text-orange-500" />
              <span>Kỹ Năng Trọng Tâm</span>
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li className="hover:text-orange-400 transition cursor-pointer">Nhận diện 5 dạng bạo lực học đường</li>
              <li className="hover:text-orange-400 transition cursor-pointer">Kỹ năng can thiệp an toàn 4D</li>
              <li className="hover:text-orange-400 transition cursor-pointer">Lá chắn phòng chống Cyberbullying</li>
              <li className="hover:text-orange-400 transition cursor-pointer">Ứng xử thông thái khi gặp mâu thuẫn</li>
              <li className="hover:text-orange-400 transition cursor-pointer">Xây dựng tình bạn thấu cảm</li>
            </ul>
          </div>

          {/* Col 3: Student Care Hub */}
          <div>
            <h4 className="text-white font-bold text-base mb-4 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Phòng Chăm Sóc Học Đường</span>
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-orange-500 mt-0.5 shrink-0" />
                <span>Phòng Tham vấn Tâm lý (Tầng 2, Nhà Hiệu Bộ FPT School)</span>
              </li>
              <li className="flex items-start gap-2">
                <PhoneCall className="w-4 h-4 text-orange-500 mt-0.5 shrink-0" />
                <span>Hotline FPT Care: 024 7300 1866</span>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="w-4 h-4 text-orange-500 mt-0.5 shrink-0" />
                <span>Email: tamlyhocduong@fpt.edu.vn</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Cam kết an toàn */}
          <div>
            <h4 className="text-white font-bold text-base mb-4 flex items-center gap-2">
              <Award className="w-4 h-4 text-emerald-400" />
              <span>Cam Kết 03 Không</span>
            </h4>
            <div className="space-y-2 text-xs">
              <div className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-slate-300">
                <span className="font-bold text-emerald-400">1. Không thờ ơ:</span> Luôn quan tâm và sẻ chia khi thấy bạn bè gặp khó khăn.
              </div>
              <div className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-slate-300">
                <span className="font-bold text-emerald-400">2. Không dung túng:</span> Không tham gia, không cổ vũ bất kỳ hành vi bắt nạt nào.
              </div>
              <div className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-slate-300">
                <span className="font-bold text-emerald-400">3. Không đơn độc:</span> Luôn có thầy cô, gia đình và bạn bè sẵn sàng đồng hành.
              </div>
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-3">
          <p>© {new Date().getFullYear()} FPT Education. Chương trình Giáo dục Kỹ năng Sống & Phòng Chống Bạo Lực Học Đường THCS.</p>
          <div className="flex items-center gap-4">
            <button onClick={onOpenCounselor} className="hover:text-orange-400 transition">Tâm Tình AI FPT</button>
            <span>•</span>
            <button onClick={onOpenReportBox} className="hover:text-orange-400 transition">Báo Cáo Ẩn Danh</button>
            <span>•</span>
            <span>Phiên bản 2.4 FPT Edu</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
