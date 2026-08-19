import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Lazy Gemini client initializer
  let aiClient: GoogleGenAI | null = null;
  function getGeminiClient(): GoogleGenAI | null {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) return null;
    if (!aiClient) {
      aiClient = new GoogleGenAI({ apiKey });
    }
    return aiClient;
  }

  // API Health Check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', time: new Date().toISOString() });
  });

  // AI Counselor endpoint - FPT School Tâm lý học đường AI
  app.post('/api/ai-counselor', async (req, res) => {
    try {
      const { message, grade, gender, history } = req.body;
      const ai = getGeminiClient();

      if (!ai) {
        // Fallback supportive answer if API key is not configured yet
        return res.json({
          reply: `Chào bạn học sinh FPT School thân mến! Thầy/cô phòng Tâm lý rất hiểu cảm giác của bạn. Trong môi trường FPT School, bạn luôn được an toàn và tôn trọng. Hãy nhớ rằng: 1. Bạn không có lỗi khi bị bắt nạt. 2. Hãy lưu lại bằng chứng nếu là bạo lực mạng. 3. Hãy chia sẻ ngay với Thầy Cô chủ nhiệm, Cha mẹ hoặc Phòng Tâm lý Học đường FPT để nhận được sự đồng hành kịp thời nhé! Hotline 111 và FPT Care luôn sẵn sàng!`,
          isFallback: true
        });
      }

      const systemInstruction = `Bạn là "Chuyên gia Tư vấn Tâm lý Học đường FPT School", một người bạn lớn, thấu hiểu, ân cần và đáng tin cậy dành cho học sinh Trung học cơ sở (THCS - Lớp 6 đến Lớp 9) của trường THCS FPT.
Học sinh hiện đang học Khối: ${grade || 'THCS'}, Giới tính: ${gender || 'Học sinh'}.

Nguyên tắc tư vấn:
1. Luôn dùng giọng điệu ấm áp, tích cực, không phán xét, gần gũi với lứa tuổi 11-15 tuổi (xưng Thầy/Cô hoặc 'Mình/Anh/Chị FPT School' và gọi 'bạn/em').
2. Tuyệt đối không đổ lỗi cho nạn nhân. Luôn nhấn mạnh an toàn cá nhân và sự tôn trọng lẫn nhau.
3. Cung cấp giải pháp thực tế theo 3 bước:
   - Bình tĩnh & Giữ an toàn (hít thở sâu, rời khỏi chỗ nguy hiểm, không đáp trả bằng bạo lực)
   - Lưu trữ thông tin/bằng chứng (nếu trên không gian mạng)
   - Tìm kiếm sự giúp đỡ từ người lớn tin cậy (Thầy cô FPT, bố mẹ, phòng Tham vấn tâm lý học đường, Tổng đài Quốc gia 111).
4. Khích lệ tinh thần "Đồng đội - Tôn trọng - Nhân ái" của FPT School.
5. Câu trả lời súc tích, dễ hiểu (dưới 200 từ), sử dụng định dạng gạch đầu dòng rõ ràng.`;

      const contents: any[] = [];
      if (Array.isArray(history) && history.length > 0) {
        for (const item of history.slice(-4)) {
          contents.push({
            role: item.role === 'user' ? 'user' : 'model',
            parts: [{ text: item.text }]
          });
        }
      }
      contents.push({
        role: 'user',
        parts: [{ text: message }]
      });

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents,
        config: {
          systemInstruction,
          temperature: 0.7,
          maxOutputTokens: 500,
        }
      });

      const replyText = response.text || 'Thầy/cô luôn sẵn sàng đồng hành cùng em. Hãy liên hệ trực tiếp phòng Tham vấn học đường FPT nhé!';
      res.json({ reply: replyText, isFallback: false });
    } catch (error: any) {
      console.error('AI Counselor error:', error);
      res.json({
        reply: `Chào bạn! Phòng Tâm lý học đường FPT School luôn lắng nghe bạn. Khi gặp bất kỳ khó khăn hoặc hành vi bạo lực nào, đừng chịu đựng một mình. Hãy tìm đến thầy cô chủ nhiệm hoặc liên hệ hotline FPT Care / Tổng đài 111 ngay nhé!`,
        isFallback: true
      });
    }
  });

  // Vite middleware in dev or static files in prod
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`FPT School Anti-Bullying WebApp running on http://localhost:${PORT}`);
  });
}

startServer();
