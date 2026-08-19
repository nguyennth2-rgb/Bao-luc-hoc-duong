import { BystanderChallenge } from '../types';

export const BYSTANDER_CHALLENGES: BystanderChallenge[] = [
  {
    id: 'by-01',
    title: 'Thử thách: Can thiệp khi thấy bạn bị vây quanh trêu chọc',
    context: 'Tại cầu thang tầng 3, một nhóm 3 học sinh đang vây lấy bạn Nam và liên tục giật kính mắt của Nam chuyền nhau trêu chọc khiến Nam loay hoay sắp khóc.',
    ruleType: 'distract',
    ruleNameVi: 'Đánh Lạc Hướng (Distract)',
    question: 'Bạn muốn giải vây cho Nam một cách thông minh và tránh xung đột trực diện. Cách xử lý nào ứng dụng tốt nhất quy tắc "Đánh Lạc Hướng"?',
    options: [
      {
        id: 'opt-1',
        action: 'Chạy đến gần, vỗ vai Nam và nói to: "Nam ơi! Thầy chủ nhiệm đang gọi cậu xuống phòng chờ gấp kìa, nhanh lên không thầy chờ!".',
        isOptimal: true,
        feedback: 'Xuất sắc! Việc tạo ra một sự kiện bất ngờ hợp lý giúp phá vỡ vòng vây ngay lập tức mà không làm căng thẳng leo thang.',
        safetyRating: 5
      },
      {
        id: 'opt-2',
        action: 'Lao vào cướp lại kính và quát mắng nhóm bạn kia.',
        isOptimal: false,
        feedback: 'Cách này dễ khiến bạn bị cuốn vào ẩu đả và nhóm bạn có thể quay sang tấn công bạn.',
        safetyRating: 2
      },
      {
        id: 'opt-3',
        action: 'Đứng im ở góc cầu thang quay video lại.',
        isOptimal: false,
        feedback: 'Quay video không giúp giải cứu bạn trong lúc nguy cấp và có thể bị coi là tiếp tay kích động.',
        safetyRating: 1
      }
    ],
    grades: ['grade-6', 'grade-7', 'grade-8', 'grade-9']
  },
  {
    id: 'by-02',
    title: 'Thử thách: Xử lý khi bạn bị cô lập sau vụ việc',
    context: 'Sau khi bị nhóm bạn trêu chọc và giễu cợt trong lớp, Lan ngồi một mình ở góc sân trường vào giờ ra chơi, gục đầu xuống gối và khóc thút thít.',
    ruleType: 'delay',
    ruleNameVi: 'Hỏi Thăm & Đồng Hành Sau Đó (Delay)',
    question: 'Theo quy tắc "Hỏi Thăm Sau Đó" (Delay), hành động nào giúp bạn thể hiện sự hỗ trợ ấm áp và thấu cảm nhất?',
    options: [
      {
        id: 'opt-1',
        action: 'Đến ngồi cạnh Lan, đưa khăn giấy/chai nước và nhẹ nhàng nói: "Tớ thấy chuyện vừa rồi trong lớp, các bạn ấy làm vậy là hoàn toàn sai. Cậu có muốn tâm sự với tớ không? Tớ luôn ở đây cùng cậu!".',
        isOptimal: true,
        feedback: 'Tuyệt vời! Hành động lắng nghe và khẳng định nạn nhân không có lỗi giúp bạn ấy hồi phục tâm lý rất nhanh và không cảm thấy đơn độc.',
        safetyRating: 5
      },
      {
        id: 'opt-2',
        action: 'Lại gần bảo: "Thôi nín đi, khóc lóc người ta lại bảo mình yếu đuối!".',
        isOptimal: false,
        feedback: 'Lời nói này vô tình phủ nhận cảm xúc đau buồn của bạn và khiến bạn cảm thấy bị phán xét hơn.',
        safetyRating: 2
      },
      {
        id: 'opt-3',
        action: 'Chụp ảnh bạn đang khóc đăng lên mạng kêu gọi cộng đồng vào giải cứu.',
        isOptimal: false,
        feedback: 'Đăng ảnh chưa có sự đồng ý xâm phạm quyền riêng tư và làm tăng thêm sự xấu hổ của bạn.',
        safetyRating: 1
      }
    ],
    grades: ['grade-6', 'grade-7', 'grade-8', 'grade-9']
  },
  {
    id: 'by-03',
    title: 'Thử thách: Nhờ người có thẩm quyền can thiệp',
    context: 'Bạn phát hiện 2 nhóm học sinh đang hẹn nhau mang gậy gộc ra sau hàng cây bãi gửi xe để giải quyết mâu thuẫn cá nhân.',
    ruleType: 'delegate',
    ruleNameVi: 'Nhờ Người Có Trách Nhiệm (Delegate)',
    question: 'Tình huống này có nguy cơ bạo lực thể xác nguy hiểm. Cách xử lý "Nhờ Người Có Trách Nhiệm" chuẩn nhất là gì?',
    options: [
      {
        id: 'opt-1',
        action: 'Chạy ngay đến Phòng Giám thị / Đội Bảo vệ trường học FPT, báo cáo rõ địa điểm và tình hình để các thầy cô/bảo vệ có mặt ngăn chặn kịp thời.',
        isOptimal: true,
        feedback: 'Chính xác 100%! Khi có nguy cơ vũ lực, giao trách nhiệm cho người lớn là nguyên tắc an toàn số 1.',
        safetyRating: 5
      },
      {
        id: 'opt-2',
        action: 'Tự mình chạy ra giữa hai nhóm để đứng giảng hòa đạo lý.',
        isOptimal: false,
        feedback: 'Rất nguy hiểm! Bạn có thể bị trúng đòn oan hoặc trở thành mục tiêu tấn công khi hai nhóm đang kích động.',
        safetyRating: 2
      },
      {
        id: 'opt-3',
        action: 'Nhắn tin cho bạn bè trong lớp ra đứng xem kịch hay.',
        isOptimal: false,
        feedback: 'Kêu gọi đám đông làm tăng nguy cơ thương tích và kích động hai nhóm thể hiện cái tôi bạo lực.',
        safetyRating: 1
      }
    ],
    grades: ['grade-7', 'grade-8', 'grade-9']
  },
  {
    id: 'by-04',
    title: 'Thử thách: Trực tiếp lên tiếng khi ranh giới an toàn cho phép',
    context: 'Trong giờ tự học, một bạn ngồi bàn trên quay xuống liên tục xé vở và giật bút của bạn ngồi cạnh. Bạn quan sát thấy bạn bắt nạt chỉ đang làm trò trêu chọc và không có vũ lực nguy hiểm.',
    ruleType: 'direct',
    ruleNameVi: 'Trực Tiếp Lên Tiếng (Direct)',
    question: 'Làm thế nào để áp dụng quy tắc "Trực Tiếp Lên Tiếng" một cách lịch sự, kiên quyết và an toàn?',
    options: [
      {
        id: 'opt-1',
        action: 'Nói bình tĩnh và rõ ràng: "Bạn ơi, dừng tay lại đi. Hành vi này làm hỏng đồ của bạn và làm ồn lớp học đấy!".',
        isOptimal: true,
        feedback: 'Rất tốt! Lên tiếng bình tĩnh và chỉ rõ hành vi sai trái mà không công kích cá nhân giúp người bắt nạt tự nhìn nhận lại hành động của mình.',
        safetyRating: 5
      },
      {
        id: 'opt-2',
        action: 'Lấy compa nhọn đâm vào tay bạn bắt nạt để cảnh cáo.',
        isOptimal: false,
        feedback: 'Sử dụng vật nhọn bạo lực là vi phạm pháp luật và gây nguy hiểm đến tính mạng.',
        safetyRating: 1
      },
      {
        id: 'opt-3',
        action: 'Cười hùa theo để giữ hòa khí.',
        isOptimal: false,
        feedback: 'Cười hùa là hành vi dung túng cho cái sai, khiến người bị bắt nạt cảm thấy cả lớp đều chống lại mình.',
        safetyRating: 1
      }
    ],
    grades: ['grade-6', 'grade-7', 'grade-8', 'grade-9']
  }
];
