import { ScenarioItem } from '../types';

export const SCENARIOS_DATA: ScenarioItem[] = [
  // Khối 6 Scenarios
  {
    id: 'sc-g6-01',
    title: 'Biệt danh châm chọc trong giờ ra chơi',
    grades: ['grade-6', 'grade-7'],
    genderRelevance: ['male', 'female', 'other'],
    context: 'Giờ ra chơi tại sân trường FPT School',
    character: 'Minh (Học sinh Lớp 6 mới chuyển cấp)',
    characterAvatar: '👦',
    location: 'Sân bóng rổ / Hành lang lớp học',
    tags: ['Bạo lực ngôn từ', 'Châm chọc ngoại hình', 'Khối 6'],
    story: 'Minh là học sinh mới vào lớp 6. Trong giờ ra chơi, một nhóm bạn cùng lớp liên tục gọi Minh bằng biệt danh "Minh Mập Chậm Chạp" và cười phá lên mỗi khi Minh đi ngang qua. Dù Minh đã tỏ vẻ không vui và im lặng bước đi, nhóm bạn vẫn bám theo và lấy cặp sách của Minh chuyền tay nhau trêu đùa. Minh cảm thấy rất buồn và ngượng ngùng trước cả khối.',
    choices: [
      {
        id: 'c1',
        text: 'Nổi giận lao vào giật lại cặp và xô xát với bạn đầu nhóm để chứng minh mình không yếu thế.',
        isCorrect: false,
        score: 10,
        feedback: 'Đáp trả bằng bạo lực thể chất chỉ khiến sự việc leo thang, dễ gây thương tích và cả hai bên đều vi phạm nội quy trường FPT.',
        advice: 'Bình tĩnh là sức mạnh. Dùng bạo lực để giải quyết bạo lực không chứng minh sự dũng cảm mà chỉ tạo thêm rắc rối.',
        fptValue: 'Kiểm soát cảm xúc & Văn minh'
      },
      {
        id: 'c2',
        text: 'Đứng thẳng người, nhìn thẳng vào mắt bạn trêu chọc và nói dõng dạc: "Tớ không thích trò đùa này, hãy trả cặp cho tớ". Nếu nhóm không dừng lại, lập tức đi về phòng Giám thị hoặc báo GVCN.',
        isCorrect: true,
        score: 100,
        feedback: 'Xuất sắc! Bạn thể hiện sự tự tin, ranh giới rõ ràng bằng lời nói dứt khoát và tìm đến sự can thiệp của thầy cô đúng lúc.',
        advice: 'Khi đối mặt với kẻ trêu chọc, sự quyết đoán và nhờ hỗ trợ từ người có trách nhiệm là cách an toàn và hiệu quả nhất.',
        fptValue: 'Dũng cảm lên tiếng & Bảo vệ bản thân'
      },
      {
        id: 'c3',
        text: 'Im lặng chấp nhận, cố gắng cười gượng để nhóm bạn nghĩ mình vui tính rồi sau đó về nhà trốn trong phòng khóc.',
        isCorrect: false,
        score: 20,
        feedback: 'Cười gượng hoặc im lặng cam chịu sẽ khiến người bắt nạt lầm tưởng bạn chấp nhận hành vi đó và tiếp tục lặp lại.',
        advice: 'Cảm xúc của bạn là chính đáng. Bạn hoàn toàn có quyền từ chối những trò đùa khiến mình tổn thương.',
        fptValue: 'Tôn trọng cảm xúc cá nhân'
      }
    ]
  },
  {
    id: 'sc-g6-02',
    title: 'Cô lập trong giờ thảo luận nhóm dự án',
    grades: ['grade-6', 'grade-7'],
    genderRelevance: ['female', 'male', 'other'],
    context: 'Phòng học trải nghiệm STEM FPT',
    character: 'Hà My (Nữ sinh tính cách rụt rè)',
    characterAvatar: '👧',
    location: 'Lớp học 6A2',
    tags: ['Bạo lực tinh thần', 'Cô lập xã hội', 'Làm việc nhóm'],
    story: 'Trong tiết học trải nghiệm, giáo viên yêu cầu chia nhóm 5 người làm mô hình khoa học. Nhóm bạn thân gồm 4 người không cho Hà My tham gia đóng góp ý kiến, thì thầm to nhỏ nhìn My cười khúc khích và phân cho My việc dọn dẹp rác khi tan học. Khi My xin phát biểu, trưởng nhóm gạt phăng: "Thôi cậu không biết gì đâu, ngồi im đi!".',
    choices: [
      {
        id: 'c1',
        text: 'Chủ động trao đổi riêng với Giáo viên bộ môn về việc phân công nhiệm vụ trong nhóm chưa công bằng và xin thầy/cô điều phối lại.',
        isCorrect: true,
        score: 100,
        feedback: 'Rất chính xác! Báo cáo với giáo viên về vấn đề làm việc nhóm giúp bảo đảm quyền lợi học tập và chấm dứt hành vi cô lập.',
        advice: 'Tại FPT School, tinh thần đồng đội (Teamwork) yêu cầu tất cả thành viên được lắng nghe và tôn trọng.',
        fptValue: 'Đồng đội & Bình đẳng học tập'
      },
      {
        id: 'c2',
        text: 'Bỏ về chỗ ngồi, không làm gì cả và tự nguyện dọn rác để mong các bạn không ghét mình.',
        isCorrect: false,
        score: 20,
        feedback: 'Việc nhượng bộ quá mức khiến sự cô lập tiếp diễn và bạn chịu thiệt thòi về điểm số cũng như tinh thần.',
        advice: 'Bạn xứng đáng được đối xử công bằng trong mọi hoạt động học tập.',
        fptValue: 'Tự tin & Tự trọng'
      },
      {
        id: 'c3',
        text: 'Hét lớn làm gián đoạn cả lớp học và đập vỡ mô hình của nhóm để xả cơn giận.',
        isCorrect: false,
        score: 0,
        feedback: 'Phá hoại tài sản và mất kiểm soát cảm xúc sẽ khiến bạn vi phạm kỷ luật và làm mất cơ hội giải quyết êm đẹp.',
        advice: 'Hãy giữ bình tĩnh và giải quyết thông qua sự hướng dẫn của thầy cô.',
        fptValue: 'Tôn trọng kỷ luật'
      }
    ]
  },

  // Khối 7 Scenarios
  {
    id: 'sc-g7-01',
    title: 'Áp lực nhóm rủ rê quay clip "dằn mặt" bạn lớp bên',
    grades: ['grade-7', 'grade-8'],
    genderRelevance: ['male', 'female', 'other'],
    context: 'Khu vực căn tin sau giờ ăn trưa',
    character: 'Đức Anh (Học sinh Lớp 7)',
    characterAvatar: '👦',
    location: 'Căn tin FPT School',
    tags: ['Áp lực bạn bè', 'Bạo lực thể chất', 'Khối 7'],
    story: 'Một người bạn chơi cùng nhóm rủ Đức Anh: "Chiều nay tụi tao hẹn thằng Tuấn lớp 7A3 ra sau sân vận động nói chuyện vì nó dám nhìn đểu tao. Mày cầm điện thoại quay clip lại cho oai, không đi là coi như phản bội anh em, tụi tao cạch mặt!". Đức Anh cảm thấy tim đập thình thịch và rất lo lắng.',
    choices: [
      {
        id: 'c1',
        text: 'Từ chối dứt khoát: "Tao không tham gia chuyện này vì đánh nhau và quay clip là vi phạm nghiêm trọng". Sau đó báo ngay cho Thầy Tổng phụ trách / GVCN để kịp thời ngăn chặn vụ việc.',
        isCorrect: true,
        score: 100,
        feedback: 'Tuyệt vời! Đây là hành động của một người bạn đích thực: dũng cảm ngăn chặn bạn mình phạm sai lầm nguy hiểm.',
        advice: 'Tình bạn chân chính không bao giờ bắt ép bạn làm điều sai trái hay vi phạm pháp luật/nội quy.',
        fptValue: 'Bản lĩnh & Trách nhiệm'
      },
      {
        id: 'c2',
        text: 'Đồng ý đi theo chỉ đứng quay clip từ xa vì nghĩ mình không trực tiếp đấm đá thì không có tội.',
        isCorrect: false,
        score: 15,
        feedback: 'Hành vi quay phim, cổ vũ, phát tán clip đánh nhau được pháp luật và nội quy coi là đồng lõa, tiếp tay cho bạo lực học đường.',
        advice: 'Đứng xem và quay clip chính là tiếp tay cổ xúy cho bạo lực.',
        fptValue: 'Thượng tôn kỷ luật'
      },
      {
        id: 'c3',
        text: 'Nói dối bị ốm để trốn về sớm, mặc kệ Tuấn bị nhóm bạn đánh đập vào buổi chiều.',
        isCorrect: false,
        score: 30,
        feedback: 'Tránh né giúp bạn tạm an toàn nhưng sự im lặng của bạn khiến một người bạn khác bị tổn thương nghiêm trọng.',
        advice: 'Hãy là Người can thiệp gián tiếp (Delegate) an toàn bằng cách báo thầy cô mà không cần ra mặt.',
        fptValue: 'Thấu cảm & Tương trợ'
      }
    ]
  },
  {
    id: 'sc-g7-02',
    title: 'Lan truyền hình ảnh dìm hàng và tin đồn trong group chat kín',
    grades: ['grade-7', 'grade-8'],
    genderRelevance: ['female', 'male', 'other'],
    context: 'Không gian mạng (Group Zalo/Messenger của lớp)',
    character: 'Lan Chi (Nữ sinh Lớp 7)',
    characterAvatar: '👧',
    location: 'Mạng xã hội',
    tags: ['Bạo lực mạng', 'Bôi nhọ danh dự', 'Bảo vệ thông tin'],
    story: 'Lan Chi phát hiện một bạn trong lớp chụp trộm khoảnh khắc Chi bị ngã lem nhem đồ ăn, sau đó chế ảnh meme hài hước kèm lời đồn Chi "ở bẩn, kiêu ngạo" đăng vào group chat 20 bạn. Nhiều bạn thả biểu tượng cười cợt và gắn tag Chi vào trêu chọc.',
    choices: [
      {
        id: 'c1',
        text: 'Chụp ảnh màn hình làm bằng chứng (kèm ngày giờ, tên tài khoản), gửi cho GVCN và Phòng Tâm lý học đường FPT hỗ trợ gỡ bài, yêu cầu xin lỗi công khai.',
        isCorrect: true,
        score: 100,
        feedback: 'Chuẩn xác! Lưu trữ chứng cứ số và nhờ can thiệp chính thức là cách hiệu quả nhất để xử lý bạo lực mạng.',
        advice: 'Không gian mạng không vô hình. Mọi hành vi bôi nhọ, xúc phạm danh dự đều để lại dấu vết số và có chế tài xử lý.',
        fptValue: 'Công dân số văn minh'
      },
      {
        id: 'c2',
        text: 'Lập tức chụp lại ảnh xấu của bạn kia và đăng bài chửi bới trả đũa gay gắt trên Facebook cá nhân.',
        isCorrect: false,
        score: 10,
        feedback: 'Đáp trả bạo lực mạng bằng bạo lực mạng chỉ tạo ra cuộc chiến độc hại và cả hai bên đều trở thành người vi phạm.',
        advice: 'Giữ bình tĩnh, đừng để cảm xúc giận dữ biến bạn thành người đi bắt nạt người khác.',
        fptValue: 'Văn hóa ứng xử mạng'
      },
      {
        id: 'c3',
        text: 'Khóa toàn bộ tài khoản mạng xã hội, không dám đi học vì sợ mọi người nhìn mình.',
        isCorrect: false,
        score: 25,
        feedback: 'Tránh né khiến bạn bị cô lập và kẻ bắt nạt không phải chịu trách nhiệm về hành vi sai trái của họ.',
        advice: 'Bạn là nạn nhân và bạn không làm gì sai. Thầy cô và nhà trường FPT luôn ở bên bảo vệ bạn.',
        fptValue: 'Tự tin vượt qua thử thách'
      }
    ]
  },

  // Khối 8 Scenarios
  {
    id: 'sc-g8-01',
    title: 'Tẩy chay trên group anti ẩn danh và quấy rối tin nhắn',
    grades: ['grade-8', 'grade-9'],
    genderRelevance: ['male', 'female', 'other'],
    context: 'Diễn đàn Confession & Mạng xã hội',
    character: 'Quốc Bảo (Học sinh Lớp 8)',
    characterAvatar: '🧑‍💻',
    location: 'Trang mạng xã hội học sinh',
    tags: ['Cyberbullying', 'Confession độc hại', 'Khối 8'],
    story: 'Sau một buổi tranh luận học thuật ở CLB Tranh biện FPT, Bảo phát hiện trên một page Confession tự phát có bài viết ẩn danh bịa đặt về đời tư của Bảo, kèm những bình luận công kích ác ý từ các nick clone. Một số tin nhắn nặc danh liên tục gửi đến yêu cầu Bảo rút khỏi CLB.',
    choices: [
      {
        id: 'c1',
        text: 'Không nhắn đôi co với nick nặc danh. Chụp lại toàn bộ bằng chứng, gửi báo cáo Report trang và liên hệ Ban Quản trị học sinh / Thầy cô cố vấn CLB để xác minh IP/danh tính theo quy trình nhà trường.',
        isCorrect: true,
        score: 100,
        feedback: 'Xuất sắc! Không "cho kẻ troll ăn thức ăn" (Don\'t feed the trolls) và xử lý theo quy trình kỹ thuật & sư phạm là lựa chọn số 1.',
        advice: 'Những kẻ tấn công nặc danh chỉ muốn thấy bạn hoảng loạn. Khi bạn xử lý bằng lý trí và pháp lý, họ sẽ phải chùn bước.',
        fptValue: 'Tỉnh táo & Làm chủ công nghệ'
      },
      {
        id: 'c2',
        text: 'Tự bỏ tiền thuê dịch vụ "hack nick / đánh sập trang" trên mạng xã hội để trả thù.',
        isCorrect: false,
        score: 0,
        feedback: 'Hành vi thuê dịch vụ tấn công mạng là vi phạm Luật An ninh mạng và có thể khiến bạn bị lừa đảo tài chính.',
        advice: 'Luôn sử dụng các kênh chính thống và pháp lý an toàn của nhà trường FPT.',
        fptValue: 'Thượng tôn pháp luật'
      },
      {
        id: 'c3',
        text: 'Nhượng bộ ngay lập tức bằng cách xin rời khỏi CLB và xin lỗi kẻ nặc danh.',
        isCorrect: false,
        score: 20,
        feedback: 'Nhượng bộ yêu sách vô lý sẽ khuyến khích kẻ bắt nạt tiếp tục nhắm vào bạn trong tương lai.',
        advice: 'Hãy kiên định với đam mê và quyền lợi chính đáng của mình dưới sự bảo vệ của thầy cô.',
        fptValue: 'Kiên định bản lĩnh'
      }
    ]
  },
  {
    id: 'sc-g8-02',
    title: 'Body Shaming và đùa cợt tâm sinh lý tuổi dậy thì',
    grades: ['grade-8', 'grade-7'],
    genderRelevance: ['female', 'male', 'other'],
    context: 'Hành lang phòng thay đồ thể chất',
    character: 'Thảo Vy (Nữ sinh Lớp 8)',
    characterAvatar: '👩‍🎨',
    location: 'Khu thể thao FPT School',
    tags: ['Body Shaming', 'Bạo lực giới', 'Tôn trọng khác biệt'],
    story: 'Trong giờ thể dục, Vy mặc đồng phục thể thao. Một nhóm bạn nam đứng bên cạnh huýt sáo, bàn tán to nhỏ về chiều cao và vóc dáng đang phát triển của Vy bằng những từ ngữ khiếm nhã, khiến Vy vô cùng xấu hổ và không dám bước ra sân tập.',
    choices: [
      {
        id: 'c1',
        text: 'Thầy/Cô dạy Thể chất ngay gần đó: Vy bước tới và trình bày ngắn gọn sự việc với Thầy/Cô để nhắc nhở và giáo dục nhóm bạn ngay tại chỗ về ranh giới tôn trọng.',
        isCorrect: true,
        score: 100,
        feedback: 'Chính xác! Lên tiếng ngay khi bị quấy rối/body shaming giúp thiết lập ranh giới văn minh học đường ngay lập tức.',
        advice: 'Cơ thể mỗi người phát triển theo cách riêng biệt và đáng được trân trọng. Bình phẩm khiếm nhã là hành vi quấy rối không được phép.',
        fptValue: 'Tôn trọng bình đẳng giới'
      },
      {
        id: 'c2',
        text: 'Tự ti nghĩ rằng lỗi do mình mặc đồng phục không đẹp nên từ nay xin miễn học thể dục.',
        isCorrect: false,
        score: 15,
        feedback: 'Tuyệt đối không đổ lỗi cho bản thân! Lỗi hoàn toàn thuộc về những kẻ có hành vi bất lịch sự và thiếu văn hóa.',
        advice: 'Tự tin vào bản thân là chìa khóa giúp bạn tỏa sáng.',
        fptValue: 'Yêu thương bản thân'
      },
      {
        id: 'c3',
        text: 'Chửi bới ầm ĩ bằng những lời lẽ xúc phạm lại gia đình của nhóm bạn nam.',
        isCorrect: false,
        score: 10,
        feedback: 'Dùng lời lẽ tục tĩu đáp trả chỉ làm hạ thấp phẩm giá của chính mình và không giải quyết được vấn đề.',
        advice: 'Hãy giữ phẩm cách văn minh của học sinh FPT School.',
        fptValue: 'Ứng xử chuẩn mực'
      }
    ]
  },

  // Khối 9 Scenarios
  {
    id: 'sc-g9-01',
    title: 'Mâu thuẫn nhóm ôn thi & Nguy cơ xô xát sau cổng trường',
    grades: ['grade-9', 'grade-8'],
    genderRelevance: ['male', 'female', 'other'],
    context: 'Cổng trường FPT lúc tan học',
    character: 'Huy Hoàng (Nam sinh Lớp 9)',
    characterAvatar: '🧑‍💻',
    location: 'Cổng trường FPT',
    tags: ['Bạo lực thể chất', 'Nguy cơ ngoài cổng trường', 'Khối 9'],
    story: 'Do bất đồng ý kiến khi bầu nhóm trưởng dự án tốt nghiệp lớp 9, một bạn tên Nam tuyên bố: "Tan học ở lại cổng trường solo 1-1, ai thua phải rút khỏi đội". Nam còn gọi thêm 2 người bạn ngoài trường đứng chờ sẵn ở quán trà sữa đối diện.',
    choices: [
      {
        id: 'c1',
        text: 'Tuyệt đối không ra điểm hẹn. Ở lại trong khuôn viên trường an toàn, thông báo ngay cho Đội Bảo vệ trường và GVCN để hộ tống về và triệu tập phụ huynh hai bên đối thoại văn minh vào ngày mai.',
        isCorrect: true,
        score: 100,
        feedback: 'Rất sáng suốt! Tránh xa bẫy bạo lực thể chất và ưu tiên an toàn tính mạng là biểu hiện của người có trí tuệ và bản lĩnh.',
        advice: 'Một phút bốc đồng có thể đánh đổi bằng tương lai học tập và pháp luật. Giải quyết bằng đối thoại có giám hộ là cách duy nhất.',
        fptValue: 'Bản lĩnh & Trí tuệ'
      },
      {
        id: 'c2',
        text: 'Nhận lời thách đấu và gọi thêm anh em trong hội game mang theo đồ đạc để "ăn thua đủ".',
        isCorrect: false,
        score: 0,
        feedback: 'Hành vi tụ tập đánh nhau có hung khí có thể bị xử lý hình sự, đình chỉ học tập và để lại hậu quả khôn lường.',
        advice: 'Bạo lực không bao giờ là câu trả lời.',
        fptValue: 'Thượng tôn pháp luật'
      },
      {
        id: 'c3',
        text: 'Âm thầm trèo tường rào phía sau trốn về mà không báo cho ai, hy vọng ngày mai mọi chuyện sẽ tự qua đi.',
        isCorrect: false,
        score: 30,
        feedback: 'Trốn tránh tạm thời không giải quyết triệt để mâu thuẫn và nguy cơ bị phục kích vẫn còn đó vào ngày hôm sau.',
        advice: 'Hãy để nhà trường và gia đình cùng đồng hành tháo gỡ ngòi nổ xung đột một cách an toàn.',
        fptValue: 'Chủ động tìm kiếm trợ giúp'
      }
    ]
  },
  {
    id: 'sc-g9-02',
    title: 'Áp lực điểm số thi cử & Hành vi bắt nạt tống tiền (Trấn lột)',
    grades: ['grade-9', 'grade-8'],
    genderRelevance: ['male', 'female', 'other'],
    context: 'Nhà để xe trường học',
    character: 'Thành Long (Học sinh Lớp 9)',
    characterAvatar: '👦',
    location: 'Khu vực vắng người',
    tags: ['Trấn lột tài sản', 'Cưỡng ép học thuật', 'Khối 9'],
    story: 'Một học sinh cá biệt lớp trên chặn xe Thành Long và đe dọa: "Mỗi tuần phải nộp 100k tiền bảo kê và làm sẵn bài tập Toán cho tao chép. Nếu mách thầy cô hay bố mẹ thì liệu hồn ăn đòn nhừ tử!".',
    choices: [
      {
        id: 'c1',
        text: 'Không đưa tiền và không làm bài hộ. Đi thẳng đến Phòng Tư vấn Tâm lý / Ban Giám hiệu FPT School báo cáo chi tiết sự việc để nhà trường có biện pháp xử lý kỷ luật nghiêm khắc và bảo vệ an toàn 24/7.',
        isCorrect: true,
        score: 100,
        feedback: 'Hoàn toàn chính xác! Bắt nạt tống tiền sẽ leo thang nếu bạn đáp ứng. Chỉ có sự can thiệp kiên quyết của nhà trường mới dập tắt triệt để.',
        advice: 'Kẻ đe dọa luôn dùng nỗi sợ để thao túng bạn. Khi bạn dũng cảm công khai sự việc với người có thẩm quyền, kẻ bắt nạt sẽ mất hết quyền lực.',
        fptValue: 'Dũng cảm & Chính trực'
      },
      {
        id: 'c2',
        text: 'Lấy tiền tiết kiệm ăn sáng nộp cho bạn để đổi lấy sự bình yên tạm thời.',
        isCorrect: false,
        score: 10,
        feedback: 'Đưa tiền một lần sẽ mở đường cho những lần đòi hỏi lớn hơn và bạn sẽ rơi vào vòng xoáy tống tiền liên miên.',
        advice: 'Không bao giờ thỏa hiệp với hành vi tống tiền hoặc cưỡng đoạt.',
        fptValue: 'Tự bảo vệ tài sản & Bản thân'
      },
      {
        id: 'c3',
        text: 'Nghỉ học liên miên để trốn tránh gặp mặt.',
        isCorrect: false,
        score: 15,
        feedback: 'Nghỉ học ảnh hưởng nghiêm trọng đến kỳ thi quan trọng của lớp 9 và không thể giải quyết được gốc rễ vấn đề.',
        advice: 'Trường học là nơi an toàn của bạn. Hãy để nhà trường bảo vệ quyền được học tập của bạn.',
        fptValue: 'Bảo vệ quyền học tập'
      }
    ]
  }
];
