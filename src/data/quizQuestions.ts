import { QuizQuestion } from '../types';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q-01',
    question: 'Số điện thoại Tổng đài Quốc gia Bảo vệ Trẻ em tại Việt Nam hoạt động 24/7 (miễn phí) là số nào?',
    options: ['111', '113', '114', '115'],
    correctIndex: 0,
    explanation: 'Tổng đài 111 là đường dây nóng quốc gia bảo vệ trẻ em, tiếp nhận thông tin và can thiệp bảo vệ khẩn cấp 24/24 hoàn toàn miễn phí.',
    tip: 'Hãy ghi nhớ số 111 như một số cứu nạn khẩn cấp của chính bạn và bạn bè!',
    grades: ['grade-6', 'grade-7', 'grade-8', 'grade-9'],
    category: 'Kiến thức An toàn'
  },
  {
    id: 'q-02',
    question: 'Khi chứng kiến một bạn học sinh đang bị một nhóm dồn vào góc tường bắt nạt, hành động nào là AN TOÀN và ĐÚNG ĐẮN nhất?',
    options: [
      'Lao vào đấm nhau với nhóm bắt nạt để cứu bạn',
      'Đứng lại dùng điện thoại livestream để tăng tương tác',
      'Nhanh chóng đi tìm Thầy Cô / Giám thị hoặc hô to "Có Thầy Cô đang tới kìa!" để giải tán đám đông',
      'Giả vờ không thấy gì và bỏ đi chỗ khác'
    ],
    correctIndex: 2,
    explanation: 'Tìm kiếm sự trợ giúp của người lớn (Delegate) hoặc đánh lạc hướng (Distract) là giải pháp can thiệp thông minh giúp bảo vệ an toàn cho cả bạn và nạn nhân.',
    tip: 'Nguyên tắc an toàn: Không đặt bản thân vào nguy hiểm thể xác.',
    grades: ['grade-6', 'grade-7', 'grade-8', 'grade-9'],
    category: 'Kỹ năng Can thiệp'
  },
  {
    id: 'q-03',
    question: 'Định nghĩa nào sau đây phản ánh ĐÚNG NHẤT về "Bắt nạt học đường" (School Bullying)?',
    options: [
      'Bất kỳ sự bất đồng quan điểm nào trong giờ học',
      'Hành vi gây hại lặp đi lặp lại có chủ đích, dựa trên sự chênh lệch quyền lực giữa người bắt nạt và nạn nhân',
      'Một lần vô tình làm đổ nước vào áo bạn',
      'Hai bạn thi đấu thể thao quyết liệt'
    ],
    correctIndex: 1,
    explanation: 'Bắt nạt có 3 đặc điểm then chốt: Có chủ đích gây hại, Lặp đi lặp lại nhiều lần, và Có sự chênh lệch quyền lực (số lượng, thể lực, vị thế).',
    tip: 'Bắt nạt không phải là mâu thuẫn bình thường giữa hai người ngang sức.',
    grades: ['grade-6', 'grade-7', 'grade-8', 'grade-9'],
    category: 'Nhận diện Bản chất'
  },
  {
    id: 'q-04',
    question: 'Quy tắc 4D trong kỹ năng "Người can thiệp thông thái" (Upstander) bao gồm những bước nào?',
    options: [
      'Direct (Trực tiếp), Distract (Đánh lạc hướng), Delegate (Nhờ hỗ trợ), Delay (Hỏi thăm sau đó)',
      'Danger (Nguy hiểm), Damage (Tổn hại), Defend (Tự vệ), Destroy (Phá hủy)',
      'Drink (Uống nước), Drive (Lái xe), Dive (Lặn), Dance (Nhảy múa)',
      'Discuss (Bàn tán), Doubt (Nghi ngờ), Deny (Phủ nhận), Delete (Xóa)'
    ],
    correctIndex: 0,
    explanation: 'Mô hình 4D là chuẩn mực quốc tế giúp học sinh can thiệp an toàn và hiệu quả khi thấy người khác gặp rắc rối.',
    tip: 'Hãy nhớ: Trực tiếp - Đánh lạc hướng - Nhờ người lớn - Hỏi thăm chia sẻ!',
    grades: ['grade-7', 'grade-8', 'grade-9'],
    category: 'Kỹ năng 4D FPT'
  },
  {
    id: 'q-05',
    question: 'Khi bạn nhận được tin nhắn nặc danh đe dọa hoặc bôi nhọ trên mạng xã hội, bước đầu tiên nên làm là gì?',
    options: [
      'Chụp ảnh màn hình làm bằng chứng (kèm ngày giờ, tên tài khoản) trước khi chặn (Block)',
      'Nhắn tin chửi lại thật thậm tệ bằng lời lẽ xúc phạm',
      'Xóa ngay ứng dụng và im lặng chịu đựng',
      'Đăng đàn công khai thách thức kẻ nặc danh'
    ],
    correctIndex: 0,
    explanation: 'Bằng chứng số (Screenshot, link bài viết) là cơ sở pháp lý duy nhất để nhà trường và cơ quan chức năng truy vết danh tính kẻ bắt nạt.',
    tip: 'Luôn lưu giữ bằng chứng trước khi thực hiện thao tác Chặn (Block)!',
    grades: ['grade-6', 'grade-7', 'grade-8', 'grade-9'],
    category: 'An toàn Số'
  },
  {
    id: 'q-06',
    question: 'Hành vi "đứng xem, cười cợt và quay video khi bạn bị đánh" được xếp vào vai trò nào trong bạo lực học đường?',
    options: [
      'Người vô can không liên quan',
      'Người tiếp tay / Cổ vũ bạo lực (Reinforcer/Bystander tiêu cực)',
      'Người giải cứu',
      'Người hòa giải'
    ],
    correctIndex: 1,
    explanation: 'Khán giả cổ vũ hoặc quay clip tạo ra "sân khấu" tiếp thêm động lực cho kẻ bạo lực và phải chịu trách nhiệm kỷ luật như đồng phạm.',
    tip: 'Sự im lặng và cổ vũ của đám đông là vũ khí nguy hiểm nhất nuôi dưỡng bạo lực!',
    grades: ['grade-6', 'grade-7', 'grade-8', 'grade-9'],
    category: 'Tâm lý Học đường'
  },
  {
    id: 'q-07',
    question: 'Giá trị cốt lõi nào của FPT Education luôn đề cao sự thấu hiểu, tôn trọng cá tính riêng của mỗi học sinh?',
    options: [
      'Tôn trọng – Đổi mới – Đồng đội',
      'Thắng thua – Tranh giành – Áp đặt',
      'Cạnh tranh gay gắt – Phán xét',
      'Bắt chước – Rập khuôn'
    ],
    correctIndex: 0,
    explanation: 'Tôn trọng cá nhân, Tinh thần đổi mới và Tình đồng đội gắn kết là kim chỉ nam xây dựng văn hóa trường học hạnh phúc FPT School.',
    tip: 'FPTer luôn tự hào về tinh thần tôn trọng sự khác biệt của mọi bạn bè!',
    grades: ['grade-6', 'grade-7', 'grade-8', 'grade-9'],
    category: 'Văn hóa FPT School'
  },
  {
    id: 'q-08',
    question: 'Theo Bộ luật Dân sự và Luật Trẻ em Việt Nam, hành vi xúc phạm nghiêm trọng danh dự, nhân phẩm của người khác trên mạng xã hội có thể bị xử lý như thế nào?',
    options: [
      'Không bị xử lý vì mạng xã hội là ảo',
      'Bị phạt tiền vi phạm hành chính, bồi thường thiệt hại và có thể bị truy cứu trách nhiệm hình sự',
      'Chỉ bị khóa tài khoản 24 giờ',
      'Chỉ bị viết bản kiểm điểm nhẹ nhàng'
    ],
    correctIndex: 1,
    explanation: 'Nghị định 15/2020/NĐ-CP và Luật An ninh mạng quy định phạt tiền từ hàng triệu đồng và có thể truy cứu trách nhiệm hình sự đối với hành vi vu khống, xúc phạm người khác trên mạng.',
    tip: 'Mạng là ảo nhưng hậu quả pháp lý và tổn thương là hoàn toàn có thật!',
    grades: ['grade-8', 'grade-9'],
    category: 'Pháp luật & Trách nhiệm'
  },
  {
    id: 'q-09',
    question: 'Khi một người bạn kể với bạn rằng bạn ấy đang bị bắt nạt và có ý nghĩ tiêu cực, câu nói nào thể hiện sự hỗ trợ TỐT NHẤT?',
    options: [
      '"Cậu yếu đuối quá, có thế cũng khóc!"',
      '"Kệ đi, ai chẳng từng bị bắt nạt vài lần."',
      '"Tớ luôn ở đây lắng nghe cậu. Cậu không có lỗi gì cả. Chúng mình cùng tìm Thầy/Cô tư vấn giúp nhé!"',
      '"Đừng kể với ai, kể ra người ta lại cười cho đấy."'
    ],
    correctIndex: 2,
    explanation: 'Sự lắng nghe không phán xét, khẳng định nạn nhân không có lỗi và đồng hành tìm kiếm trợ giúp là chiếc phao cứu sinh quý giá nhất.',
    tip: 'Một lời động viên ấm áp có thể cứu vãn cả một tâm hồn.',
    grades: ['grade-6', 'grade-7', 'grade-8', 'grade-9'],
    category: 'Kỹ năng Đồng cảm'
  },
  {
    id: 'q-10',
    question: 'Phòng ban nào trong trường FPT School là nơi chuyên môn tiếp nhận lắng nghe tâm sự và gỡ rối tâm lý an toàn cho học sinh?',
    options: [
      'Phòng Bảo vệ',
      'Phòng Tham vấn / Tư vấn Tâm lý Học đường (FPT School Counseling Center)',
      'Phòng Kế toán tài vụ',
      'Phòng Thiết bị máy tính'
    ],
    correctIndex: 1,
    explanation: 'Phòng Tư vấn Tâm lý Học đường FPT luôn có các chuyên gia tâm lý thân thiện sẵn sàng bảo mật thông tin và đồng hành cùng học sinh.',
    tip: 'Tìm đến phòng Tâm lý học đường là biểu hiện của người có ý thức chăm sóc sức khỏe tinh thần!',
    grades: ['grade-6', 'grade-7', 'grade-8', 'grade-9'],
    category: 'Nguồn lực Hỗ trợ'
  }
];
