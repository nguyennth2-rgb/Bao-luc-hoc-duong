import React, { useState } from 'react';
import { StudentProfile } from '../types';
import { sounds } from '../utils/audio';
import { Sparkles, Send, X, Bot, User, PhoneCall, ShieldCheck, Heart } from 'lucide-react';

interface CounselorAIModalProps {
  profile: StudentProfile | null;
  onClose: () => void;
  onOpenSOS: () => void;
}

interface Message {
  role: 'user' | 'model';
  text: string;
  timestamp: string;
}

export const CounselorAIModal: React.FC<CounselorAIModalProps> = ({
  profile,
  onClose,
  onOpenSOS
}) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'model',
      text: `Chào bạn học sinh FPT School thân yêu! 💚 Mình là **Chuyên gia Tư vấn Tâm lý Học đường FPT**. Mình luôn ở đây để lắng nghe bất kỳ tâm sự, lo lắng hay tình huống khó xử nào mà bạn đang gặp phải. Mọi chia sẻ ở đây đều an toàn và tôn trọng bạn!`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const quickPrompts = [
    'Mình bị nhóm bạn cô lập trong giờ ra chơi',
    'Có bạn lập group anti bêu riếu mình trên mạng',
    'Mình bị bắt nộp tiền bảo kê, phải làm sao?',
    'Bạn cùng lớp bị bắt nạt, mình muốn giúp an toàn',
    'Mình bị trêu chọc ác ý về ngoại hình'
  ];

  const handleSend = async (textToSend?: string) => {
    const text = (textToSend || input).trim();
    if (!text || isLoading) return;

    sounds.playClick();
    const userMsg: Message = {
      role: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/ai-counselor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          grade: profile?.grade || 'grade-6',
          gender: profile?.gender || 'male',
          history: messages.slice(-4)
        })
      });

      const data = await response.json();
      const botReply = data.reply || 'Thầy/Cô luôn ở đây lắng nghe bạn. Hãy nhớ chia sẻ trực tiếp với GVCN hoặc gọi Hotline 111 khi cần nhé!';

      sounds.playCorrect();
      setMessages(prev => [
        ...prev,
        {
          role: 'model',
          text: botReply,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } catch (err) {
      console.error('Counselor chat error:', err);
      setMessages(prev => [
        ...prev,
        {
          role: 'model',
          text: 'Chào bạn! Trong mọi tình huống bạo lực học đường, bạn không hề có lỗi. Hãy bình tĩnh, ghi nhớ bằng chứng và báo ngay cho Thầy Cô chủ nhiệm hoặc phòng Tâm lý học đường FPT nhé!',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-2xl w-full h-[640px] shadow-2xl border border-orange-200 flex flex-col overflow-hidden animate-scaleUp">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 p-4 sm:p-5 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-2xl shadow-inner">
              💚
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h3 className="font-extrabold text-base font-display">Tâm Tình Học Đường AI FPT</h3>
                <span className="bg-white/20 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">Trực tuyến</span>
              </div>
              <p className="text-[11px] text-orange-100 font-medium">Lắng nghe 24/7 • Thấu cảm • Bảo mật</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onOpenSOS}
              className="bg-red-600 hover:bg-red-700 text-white text-xs font-bold px-3 py-1.5 rounded-xl transition flex items-center gap-1"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>SOS: 111</span>
            </button>
            <button onClick={onClose} className="text-white/80 hover:text-white p-1.5 rounded-xl">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Quick Prompts Bar */}
        <div className="px-4 py-2 bg-orange-50/70 border-b border-orange-100 flex items-center gap-2 overflow-x-auto text-xs shrink-0">
          <span className="font-bold text-orange-700 whitespace-nowrap text-[11px]">Chủ đề nhanh:</span>
          {quickPrompts.map((p, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(p)}
              disabled={isLoading}
              className="px-2.5 py-1 bg-white hover:bg-orange-100 text-slate-700 text-[11px] font-semibold rounded-full border border-orange-200 whitespace-nowrap transition"
            >
              {p}
            </button>
          ))}
        </div>

        {/* Message Thread */}
        <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4 bg-slate-50/50">
          {messages.map((m, idx) => {
            const isBot = m.role === 'model';

            return (
              <div
                key={idx}
                className={`flex items-start gap-2.5 ${isBot ? 'justify-start' : 'justify-end'}`}
              >
                {isBot && (
                  <div className="w-8 h-8 rounded-xl bg-orange-100 border border-orange-300 flex items-center justify-center text-base shrink-0 mt-1 shadow-xs">
                    🐸
                  </div>
                )}

                <div className={`max-w-[85%] rounded-2xl p-3.5 text-xs sm:text-sm leading-relaxed shadow-xs ${
                  isBot 
                    ? 'bg-white text-slate-800 border border-slate-200' 
                    : 'bg-gradient-to-r from-orange-500 to-amber-500 text-white'
                }`}>
                  <div className="whitespace-pre-line">{m.text}</div>
                  <div className={`text-[9px] mt-1.5 text-right font-medium ${isBot ? 'text-slate-400' : 'text-orange-100'}`}>
                    {m.timestamp}
                  </div>
                </div>

                {!isBot && (
                  <div className="w-8 h-8 rounded-xl bg-orange-500 text-white flex items-center justify-center text-xs font-bold shrink-0 mt-1 shadow-xs">
                    {profile?.name.charAt(0) || 'Em'}
                  </div>
                )}
              </div>
            );
          })}

          {isLoading && (
            <div className="flex items-center gap-2 text-xs text-slate-400 p-2 italic">
              <span className="w-2 h-2 rounded-full bg-orange-400 animate-ping" />
              <span>Chuyên gia tâm lý FPT đang suy nghĩ và gõ lời khuyên cho bạn...</span>
            </div>
          )}
        </div>

        {/* Input Footer */}
        <div className="p-3 sm:p-4 bg-white border-t border-slate-200 shrink-0">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Chia sẻ bất kỳ băn khoăn nào của bạn về bạn bè, trường lớp..."
              className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 font-medium"
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="bg-orange-500 hover:bg-orange-600 disabled:opacity-40 text-white p-2.5 rounded-xl transition shadow-xs"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>

      </div>
    </div>
  );
};
