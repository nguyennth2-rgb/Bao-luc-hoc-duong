import React from 'react';
import { sounds } from '../utils/audio';
import { PhoneCall, ShieldAlert, X, AlertTriangle, HeartHandshake, FileCheck } from 'lucide-react';

interface SOSModalProps {
  onClose: () => void;
}

export const SOSModal: React.FC<SOSModalProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border-4 border-red-500 my-6 animate-scaleUp">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-red-100 text-red-600 flex items-center justify-center text-3xl shrink-0 animate-pulse">
              🚨
            </div>
            <div>
              <h3 className="font-black text-lg sm:text-xl text-slate-900 font-display">
                Đường Dây Nóng Khẩn Cấp 24/7
              </h3>
              <p className="text-xs text-red-600 font-bold">
                Luôn có người sẵn sàng bảo vệ bạn trong mọi tình huống!
              </p>
            </div>
          </div>

          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 rounded-xl">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4 mt-6">
          
          {/* Main Hotlines */}
          <div className="space-y-3">
            
            {/* 111 National Hotline */}
            <div className="p-4 rounded-2xl bg-red-50 border-2 border-red-200 flex items-center justify-between gap-4">
              <div>
                <div className="text-[11px] font-black uppercase text-red-700 tracking-wider">
                  Tổng Đài Quốc Gia Bảo Vệ Trẻ Em (Miễn phí 24/7)
                </div>
                <div className="text-2xl font-black text-red-600 font-display">111</div>
                <div className="text-xs text-slate-600">Hỗ trợ khẩn cấp mọi vụ việc bạo lực, bắt nạt trẻ em</div>
              </div>
              <a
                href="tel:111"
                onClick={() => sounds.playClick()}
                className="bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs px-4 py-2.5 rounded-xl shadow-md transition flex items-center gap-1 shrink-0"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>Gọi 111</span>
              </a>
            </div>

            {/* FPT School Care */}
            <div className="p-4 rounded-2xl bg-orange-50 border border-orange-200 flex items-center justify-between gap-4">
              <div>
                <div className="text-[11px] font-black uppercase text-orange-700 tracking-wider">
                  Phòng Tham Vấn Tâm Lý FPT School
                </div>
                <div className="text-xl font-black text-orange-600 font-display">024.7300.6868</div>
                <div className="text-xs text-slate-600">Thầy Cô tâm lý và Ban Giám hiệu FPT sẵn sàng lắng nghe</div>
              </div>
              <a
                href="tel:02473006868"
                onClick={() => sounds.playClick()}
                className="bg-orange-500 hover:bg-orange-600 text-white font-extrabold text-xs px-4 py-2.5 rounded-xl shadow-md transition flex items-center gap-1 shrink-0"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>Gọi FPT</span>
              </a>
            </div>

            {/* Police & Emergency */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-center">
                <div className="text-[10px] font-bold text-slate-500 uppercase">Cảnh sát phản ứng nhanh</div>
                <div className="text-lg font-black text-slate-900 font-display">113</div>
              </div>
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-center">
                <div className="text-[10px] font-bold text-slate-500 uppercase">Cấp cứu y tế</div>
                <div className="text-lg font-black text-slate-900 font-display">115</div>
              </div>
            </div>

          </div>

          {/* 4 Golden Steps when in danger */}
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-2">
            <div className="font-extrabold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
              <ShieldAlert className="w-4 h-4 text-orange-500" />
              <span>4 Bước Tự Vệ Thông Thái Khi Nguy Cấp:</span>
            </div>
            <ol className="list-decimal pl-4 space-y-1 text-slate-600 leading-relaxed font-medium">
              <li><strong>Giữ bình tĩnh:</strong> Hít thở sâu, di chuyển đến nơi đông người hoặc phòng Thầy Cô/Bảo vệ.</li>
              <li><strong>Nói KHÔNG rõ ràng:</strong> Giữ khoảng cách, kiên quyết từ chối yêu cầu vô lý.</li>
              <li><strong>Lưu giữ bằng chứng:</strong> Chụp màn hình tin nhắn xúc phạm, ghi nhớ địa điểm & nhân chứng.</li>
              <li><strong>Lên tiếng ngay:</strong> Báo cáo cho GVCN, Cha Mẹ hoặc gửi thư ẩn danh trên WebApp này.</li>
            </ol>
          </div>

          <div className="pt-2 text-center">
            <button
              onClick={onClose}
              className="w-full bg-slate-800 hover:bg-slate-900 text-white font-bold py-3 px-4 rounded-2xl transition text-xs"
            >
              Đã hiểu & Đóng bảng khẩn cấp
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
