import { BullyingRadarItem } from '../types';

export const RADAR_ITEMS: BullyingRadarItem[] = [
  {
    id: 'r-01',
    statement: 'Cố tình xô đẩy, giật balo hoặc đá vào chân bạn khi đi qua hành lang và cười cợt.',
    category: 'physical',
    categoryName: 'Bạo lực Thể chất',
    isBullying: true,
    severity: 'severe',
    explanation: 'Mọi hành vi xâm phạm thân thể, làm hư hại đồ dùng cá nhân mà không có sự đồng thuận đều là bạo lực thể chất.',
    solution: 'Giữ khoảng cách an toàn, hô to để mọi người xung quanh chú ý và báo ngay cho giám thị/thầy cô.',
    grades: ['grade-6', 'grade-7', 'grade-8', 'grade-9']
  },
  {
    id: 'r-02',
    statement: 'Cả nhóm cùng rủ nhau không nói chuyện, không cho bạn ngồi cùng bàn ăn trưa trong suốt 2 tuần liền.',
    category: 'emotional',
    categoryName: 'Bạo lực Tinh thần & Cô lập',
    isBullying: true,
    severity: 'severe',
    explanation: 'Tẩy chay và cô lập có chủ đích (Silent Treatment) gây tổn thương tâm lý sâu sắc không kém gì bạo lực thể xác.',
    solution: 'Chia sẻ với giáo viên chủ nhiệm hoặc cán bộ tâm lý trường FPT để được hỗ trợ gắn kết và tháo gỡ hiểu lầm.',
    grades: ['grade-6', 'grade-7', 'grade-8', 'grade-9']
  },
  {
    id: 'r-03',
    statement: 'Hai người bạn thân cùng chơi đá cầu, một bạn trượt chân ngã và cả hai cùng cười phá lên rồi đỡ nhau dậy.',
    category: 'healthy_joke',
    categoryName: 'Trêu đùa Lành mạnh',
    isBullying: false,
    severity: 'safe',
    explanation: 'Đây là tình huống vui đùa hai chiều lành mạnh khi cả hai bên đều cảm thấy thoải mái và có hành động giúp đỡ nhau.',
    solution: 'Tiếp tục duy trì tình bạn vui tươi, luôn chú ý an toàn khi vận động.',
    grades: ['grade-6', 'grade-7', 'grade-8', 'grade-9']
  },
  {
    id: 'r-04',
    statement: 'Đặt cho bạn biệt danh miệt thị ngoại hình (ví dụ: "chân voi", "mặt mụn", "thằng lùn") và lặp đi lặp lại trước đám đông.',
    category: 'verbal',
    categoryName: 'Bạo lực Ngôn từ & Miệt thị',
    isBullying: true,
    severity: 'moderate',
    explanation: 'Gắn nhãn tiêu cực và xúc phạm ngoại hình là bạo lực ngôn từ (Body Shaming), làm suy giảm lòng tự trọng của nạn nhân.',
    solution: 'Nói rõ ràng: "Tớ có tên đàng hoàng, hãy gọi tên tớ và dừng việc nhận xét ngoại hình người khác lại!".',
    grades: ['grade-6', 'grade-7', 'grade-8', 'grade-9']
  },
  {
    id: 'r-05',
    statement: 'Lấy ảnh cá nhân của bạn bè chế thành meme xúc phạm rồi chia sẻ vào nhóm chat công khai trên Zalo/Facebook.',
    category: 'cyber',
    categoryName: 'Bạo lực Mạng (Cyberbullying)',
    isBullying: true,
    severity: 'severe',
    explanation: 'Sử dụng công nghệ số để bêu riếu, xúc phạm danh dự cá nhân là hành vi bạo lực mạng vi phạm pháp luật và nội quy trường FPT.',
    solution: 'Chụp lại bằng chứng tin nhắn/bài đăng, báo cáo quản trị viên group và gửi cho giáo viên xử lý.',
    grades: ['grade-6', 'grade-7', 'grade-8', 'grade-9']
  },
  {
    id: 'r-06',
    statement: 'Đe dọa sẽ đánh hoặc tẩy chay nếu bạn không cho chép bài kiểm tra hoặc không làm bài tập hộ.',
    category: 'emotional',
    categoryName: 'Bạo lực Tinh thần & Đe dọa',
    isBullying: true,
    severity: 'severe',
    explanation: 'Cưỡng ép học thuật kèm lời đe dọa bạo lực là hành vi xâm phạm tự do cá nhân và gian lận học đường nghiêm trọng.',
    solution: 'Tuyệt đối không tiếp tay gian lận. Báo cáo bí mật với giáo viên bộ môn.',
    grades: ['grade-7', 'grade-8', 'grade-9']
  },
  {
    id: 'r-07',
    statement: 'Thảo luận thẳng thắn, góp ý lịch sự trong buổi họp nhóm rằng bài thuyết trình của bạn cần bổ sung thêm dẫn chứng.',
    category: 'healthy_joke',
    categoryName: 'Góp ý Học thuật Lành mạnh',
    isBullying: false,
    severity: 'safe',
    explanation: 'Góp ý mang tính xây dựng trên tinh thần tôn trọng vì mục tiêu chung của bài học là kỹ năng làm việc nhóm tốt.',
    solution: 'Lắng nghe phản hồi tích cực và cùng nhau hoàn thiện bài tập.',
    grades: ['grade-6', 'grade-7', 'grade-8', 'grade-9']
  },
  {
    id: 'r-08',
    statement: 'Lập group anti một bạn học sinh trên Facebook và rủ rê các bạn khác vào "thả phẫn nộ", bình luận chửi bới nặc danh.',
    category: 'cyber',
    categoryName: 'Bạo lực Mạng có Tổ chức',
    isBullying: true,
    severity: 'severe',
    explanation: 'Hành vi tấn công hội đồng trên mạng gây sang chấn tâm lý nặng nề cho nạn nhân.',
    solution: 'Không tham gia, không chia sẻ link group. Báo cáo ngay cho Ban Giám hiệu FPT School và phụ huynh.',
    grades: ['grade-7', 'grade-8', 'grade-9']
  },
  {
    id: 'r-09',
    statement: 'Giấu cặp sách, giày dép hoặc hộp bút của bạn bè vào thùng rác hoặc nóc tủ trong giờ ra chơi.',
    category: 'physical',
    categoryName: 'Bạo lực Thể chất & Phá hoại Tài sản',
    isBullying: true,
    severity: 'moderate',
    explanation: 'Cố tình chiếm đoạt, giấu hoặc phá hoại tài sản của người khác không phải là trò đùa vui mà là hành vi xâm hại tài sản.',
    solution: 'Yêu cầu trả lại tài sản ngay lập tức, thông báo cho lớp trưởng và giáo viên chủ nhiệm.',
    grades: ['grade-6', 'grade-7', 'grade-8']
  },
  {
    id: 'r-10',
    statement: 'Bịa đặt và lan truyền tin đồn sai sự thật về hoàn cảnh gia đình của bạn để làm bạn xấu hổ trước lớp.',
    category: 'verbal',
    categoryName: 'Bạo lực Ngôn từ & Bôi nhọ',
    isBullying: true,
    severity: 'severe',
    explanation: 'Tung tin đồn vu khống là hành vi xúc phạm danh dự nhân phẩm nghiêm trọng.',
    solution: 'Không tiếp tay lan truyền tin đồn. Yêu cầu người phát ngôn đính chính hoặc nhờ thầy cô can thiệp.',
    grades: ['grade-7', 'grade-8', 'grade-9']
  },
  {
    id: 'r-11',
    statement: 'Bạn rủ chơi trò bập bênh hoặc cầu trượt, cả hai luân phiên nhường nhau chơi.',
    category: 'healthy_joke',
    categoryName: 'Giao tiếp Thân thiện & Bình đẳng',
    isBullying: false,
    severity: 'safe',
    explanation: 'Biểu hiện của sự hòa đồng, tôn trọng luật chơi và chia sẻ cùng bạn bè.',
    solution: 'Cùng nhau lan tỏa tinh thần vui vẻ này đến các bạn xung quanh.',
    grades: ['grade-6', 'grade-7', 'grade-8', 'grade-9']
  },
  {
    id: 'r-12',
    statement: 'Dùng tài khoản ẩn danh nhắn tin dọa dẫm sẽ tiết lộ bí mật cá nhân nếu không làm theo yêu cầu.',
    category: 'cyber',
    categoryName: 'Tống tiền & Quấy rối Mạng',
    isBullying: true,
    severity: 'severe',
    explanation: 'Hành vi tống tiền, đe dọa tống tình hoặc cưỡng ép trên mạng là hành vi vi phạm pháp luật hình sự.',
    solution: 'Lưu bằng chứng, không làm theo yêu sách và báo ngay cho người lớn/công an/Tổng đài 111.',
    grades: ['grade-8', 'grade-9']
  }
];
