"use strict";

const grammarTenseFormsVi = {
  simplePast: {
    title: "Quá khứ đơn",
    patterns: [
      "Chủ ngữ + động từ ở dạng quá khứ",
      "Chủ ngữ + did not + động từ nguyên mẫu",
      "Did + chủ ngữ + động từ nguyên mẫu?",
      "Từ để hỏi + did + chủ ngữ + động từ nguyên mẫu?",
    ],
    note: "Với động từ be, dùng was/were trong câu khẳng định, wasn’t/weren’t trong câu phủ định và đặt was/were trước chủ ngữ trong câu hỏi. Ví dụ: Lúc đó đường cho xe lưu thông. Lúc đó đường không cho xe lưu thông. Lúc đó đường có cho xe lưu thông không? Đường cho xe lưu thông vào lúc nào?",
    subjectQuestion: "Ai đã khánh thành cây cầu?",
  },
  presentPerfect: {
    title: "Hiện tại hoàn thành",
    patterns: [
      "Chủ ngữ + have/has + quá khứ phân từ",
      "Chủ ngữ + have/has + not + quá khứ phân từ",
      "Have/Has + chủ ngữ + quá khứ phân từ?",
      "Từ để hỏi + have/has + chủ ngữ + quá khứ phân từ?",
    ],
    subjectQuestion: "Ai đã chọn chủ đề?",
  },
  pastProgressive: {
    title: "Quá khứ tiếp diễn",
    patterns: [
      "Chủ ngữ + was/were + động từ thêm -ing",
      "Chủ ngữ + was/were + not + động từ thêm -ing",
      "Was/Were + chủ ngữ + động từ thêm -ing?",
      "Từ để hỏi + was/were + chủ ngữ + động từ thêm -ing?",
    ],
    subjectQuestion: "Ai đang đợi hướng dẫn viên lúc đó?",
  },
  pastPerfect: {
    title: "Quá khứ hoàn thành",
    patterns: [
      "Chủ ngữ + had + quá khứ phân từ",
      "Chủ ngữ + had + not + quá khứ phân từ",
      "Had + chủ ngữ + quá khứ phân từ?",
      "Từ để hỏi + had + chủ ngữ + quá khứ phân từ?",
    ],
    subjectQuestion: "Ai đã phục chế bức tranh trước đó?",
  },
  presentPerfectPassive: {
    title: "Bị động ở thì hiện tại hoàn thành",
    patterns: [
      "Chủ ngữ + have/has + been + quá khứ phân từ",
      "Chủ ngữ + have/has + not + been + quá khứ phân từ",
      "Have/Has + chủ ngữ + been + quá khứ phân từ?",
      "Từ để hỏi + have/has + chủ ngữ + been + quá khứ phân từ?",
    ],
    subjectQuestion: "Những công viên nào đã được mở cửa?",
  },
  pastPerfectPassive: {
    title: "Bị động ở thì quá khứ hoàn thành",
    patterns: [
      "Chủ ngữ + had + been + quá khứ phân từ",
      "Chủ ngữ + had + not + been + quá khứ phân từ",
      "Had + chủ ngữ + been + quá khứ phân từ?",
      "Từ để hỏi + had + chủ ngữ + been + quá khứ phân từ?",
    ],
    subjectQuestion: "Tính đến trưa, thứ gì đã được dọn đi?",
  },
};

const grammarLessonsVi = {
  "1-LS-21": {
    title: "Từ nối để bổ sung lý do hoặc chi tiết",
    form: [
      "Also / In addition / Additionally / Furthermore / What’s more / Besides + ý mới. Đặt dấu phẩy sau từ nối khi nó đứng đầu câu.",
      "Another reason is + mệnh đề bắt đầu bằng that. Plus + ý mới thường dùng trong lời nói thân mật.",
    ],
    meaning: "Những cách diễn đạt này báo cho người nghe biết sắp có thêm một lý do hoặc thông tin bổ trợ.",
    use: "Dùng để xây dựng lập luận hoặc giải thích một lựa chọn. In addition và furthermore phù hợp với bài thuyết trình trang trọng. Plus phù hợp với cuộc thảo luận thân mật.",
    examples: ["Thư viện cần thêm chỗ học. Ngoài ra, thư viện cũng cần thêm ổ cắm sạc.", "Một lý do nữa là nhiều sinh viên học trong khuôn viên trường sau giờ lên lớp."],
  },
  "1-WR-21": {
    title: "Từ nối chỉ sự tương phản và so sánh",
    form: [
      "Để diễn đạt sự tương phản, dùng although / while / though + mệnh đề, sau đó là mệnh đề chính. Dùng whereas để đối chiếu hai mệnh đề, hoặc bắt đầu câu mới bằng however rồi thêm dấu phẩy.",
      "Để diễn đạt sự tương đồng, có thể mở đầu ý mới bằng equally rồi thêm dấu phẩy. Dùng like + cụm danh từ hoặc both + hai đối tượng.",
      "Dùng cặp on the one hand và on the other hand để trình bày hai mặt của vấn đề.",
    ],
    meaning: "Cấu trúc tương phản làm nổi bật sự khác biệt hoặc một kết quả bất ngờ. Phép so sánh trong bài này làm nổi bật sự tương đồng.",
    use: "Dùng các từ nối này khi trình bày quan điểm cân bằng hoặc so sánh cách các nhóm khác nhau hành xử.",
    examples: ["Trong khi Maya thích gặp trực tiếp thì Dan thích gọi video hơn.", "Cả cuộc gọi video lẫn cuộc gặp trực tiếp đều cho mọi người cơ hội đặt câu hỏi."],
  },
  "2-LS-39": {
    title: "Mệnh đề quan hệ",
    form: [
      "Danh từ + mệnh đề quan hệ xác định, không có dấu phẩy. Dùng who cho người, which cho vật, that cho người hoặc vật, whose để chỉ sở hữu, when chỉ thời gian và where chỉ nơi chốn.",
      "Có thể lược bỏ who, which hoặc that khi từ đó làm tân ngữ trong mệnh đề xác định. Dùng dấu phẩy để tách mệnh đề không xác định và giữ lại từ quan hệ.",
    ],
    meaning: "Mệnh đề xác định cho biết đang nói đến người hoặc vật nào. Mệnh đề không xác định bổ sung thông tin về người hoặc vật đã được xác định.",
    use: "Dùng mệnh đề quan hệ để mô tả người, nơi chốn và sự vật trong cùng một câu. Chọn từ quan hệ theo chức năng của nó trong mệnh đề.",
    examples: ["Quầy hàng chúng tôi ghé bán súp. Khu chợ nơi chúng tôi ăn trưa đóng cửa lúc sáu giờ.", "Giảng viên hướng dẫn của chúng tôi, người có gia đình điều hành một quán cà phê, đã chia sẻ cách giảm rác thải."],
  },
  "2-WR-39": {
    title: "Mệnh đề quan hệ",
    form: [
      "Dùng who cho người, that hoặc which cho vật và where cho nơi chốn. Đặt mệnh đề ngay sau danh từ mà nó bổ nghĩa.",
      "Mệnh đề xác định không dùng dấu phẩy. Mệnh đề không xác định dùng dấu phẩy để tách và không dùng that.",
    ],
    meaning: "Mệnh đề có thể xác định người, vật hoặc nơi chốn đang được nói đến, hoặc bổ sung một chi tiết về tên riêng hay danh từ.",
    use: "Dùng mệnh đề xác định khi người đọc cần biết chính xác đối tượng nào. Dùng mệnh đề không xác định để bổ sung chi tiết về đối tượng người đọc đã nhận ra.",
    examples: ["Các nông trại trồng lúa phụ thuộc vào lượng mưa đều đặn.", "Chợ Green mở cửa vào thứ Bảy và bán nông sản địa phương."],
  },
  "2-WR-41": {
    title: "Câu ghép",
    form: [
      "Mệnh đề độc lập + and / but / so + mệnh đề độc lập. Dấu phẩy trước liên từ giúp người đọc nhận ra hai phần.",
      "Mệnh đề bắt đầu bằng while hoặc since là mệnh đề phụ thuộc. Nó cần mệnh đề chính để tạo thành câu hoàn chỉnh.",
    ],
    meaning: "And bổ sung thông tin, but thể hiện sự tương phản và so giới thiệu kết quả.",
    use: "Dùng câu ghép khi hai ý hoàn chỉnh có liên hệ chặt chẽ. Dùng mệnh đề phụ thuộc với while hoặc since khi một ý nêu sự tương phản hoặc lý do cho ý còn lại.",
    examples: ["Nông trại trồng nhiều lúa, nhưng làng vẫn nhập trái cây từ nơi khác.", "Vì đường bị ngập nên hàng được giao muộn."],
  },
  "3-LS-57": {
    title: "Động từ khuyết thiếu để đưa ra lời khuyên",
    form: ["Chủ ngữ + should / shouldn’t / could / might / may + động từ nguyên mẫu. Dùng may want to hoặc might want to để gợi ý nhẹ nhàng hơn."],
    meaning: "Should khuyên làm việc gì. Shouldn’t khuyên tránh làm việc gì. Could đưa ra một lựa chọn. May hoặc might giúp lời gợi ý bớt trực tiếp.",
    use: "Dùng should khi có lời khuyên rõ ràng và could khi muốn người nghe cân nhắc một lựa chọn.",
    examples: ["Bạn nên kiểm tra ngân sách trước khi đặt hàng.", "Bạn có thể chia sẻ chi phí với một nhóm khác."],
  },
  "3-WR-57": {
    title: "Động từ khuyết thiếu chỉ nghĩa vụ và sự cần thiết",
    form: [
      "Chủ ngữ + must / mustn’t + động từ nguyên mẫu. Chủ ngữ + need(s) to / have (has) to + động từ nguyên mẫu.",
      "Chủ ngữ + don’t (doesn’t) have to / don’t (doesn’t) need to + động từ nguyên mẫu.",
    ],
    meaning: "Must, need to và have to diễn đạt yêu cầu. Mustn’t nghĩa là bị cấm. Don’t have to và don’t need to nghĩa là không bắt buộc hoặc không cần thiết.",
    use: "Dùng các cấu trúc này cho quy định, nhiệm vụ và yêu cầu trong công việc. Xác định ý mình muốn nói là «bị cấm» hay «không bắt buộc» trước khi chọn dạng phủ định.",
    examples: ["Nhân viên không được chia sẻ mật khẩu của khách hàng.", "Khách hàng không cần in biên lai."],
  },
  "4-LS-75": {
    title: "Quá khứ đơn: sắp xếp các sự kiện trong quá khứ",
    formTables: {
      simplePast: ["Hội đồng địa phương đã khánh thành một cây cầu mới.", "Hội đồng địa phương đã không khánh thành cây cầu mới.", "Hội đồng địa phương đã khánh thành một cây cầu mới chưa?", "Hội đồng địa phương đã khánh thành cây cầu mới khi nào?"],
    },
    form: ["Dùng thì quá khứ đơn trong cả hai mệnh đề với before, after hoặc once để sắp xếp các sự kiện đã hoàn tất.", "Dùng because, since hoặc as + mệnh đề để nêu lý do. Dùng so that + mệnh đề hoặc in order to + động từ nguyên mẫu để nêu mục đích."],
    meaning: "Mệnh đề thời gian cho biết sự kiện xảy ra khi nào. Mệnh đề chỉ lý do giải thích vì sao sự kiện xảy ra. Cấu trúc chỉ mục đích cho biết ai đó muốn đạt được điều gì.",
    use: "Dùng các cấu trúc này để thuật lại diễn biến theo thời gian và giải thích lý do hoặc mục đích của những thay đổi.",
    examples: ["Tuyến xe buýt thay đổi sau khi hội đồng địa phương khánh thành một cây cầu mới.", "Hội đồng địa phương lắp hệ thống chiếu sáng tốt hơn để tăng độ an toàn."],
  },
  "4-WR-75": {
    title: "Quá khứ đơn: động từ bất quy tắc",
    formTables: {
      simplePast: ["Doanh số bán hàng trực tuyến đã tăng trong tháng Năm.", "Doanh số bán hàng trực tuyến không tăng trong tháng Năm.", "Doanh số bán hàng trực tuyến có tăng trong tháng Năm không?", "Doanh số bán hàng trực tuyến tăng khi nào?"],
    },
    form: ["Các dạng quá khứ bất quy tắc thường gặp gồm sold, rose và fell. Sau did hoặc didn’t, dùng dạng nguyên mẫu: sell, rise hoặc fall.", "Dùng from X to Y để nêu giá trị đầu và cuối, hoặc between X and Y để nêu hai mốc thời gian."],
    meaning: "Thì quá khứ đơn diễn tả một hành động đã hoàn tất, một thói quen trong quá khứ hoặc một thay đổi trong giai đoạn đã kết thúc.",
    use: "Dùng dạng quá khứ để mô tả các xu hướng đã qua. Sau didn’t, giữ dạng nguyên mẫu, kể cả khi dạng khẳng định của động từ là bất quy tắc.",
    examples: ["Số đơn đặt hàng trực tuyến tăng từ 200 lên 350 trong khoảng từ tháng Ba đến tháng Năm.", "Doanh số tại cửa hàng không tăng trong cùng giai đoạn."],
  },
  "5-LS-93": {
    title: "Từ chỉ lượng",
    form: [
      "Dùng a few + danh từ đếm được số nhiều, a little + danh từ không đếm được và a lot of + cả hai loại. Dùng a few of + the, these hoặc từ chỉ sở hữu + danh từ số nhiều để nói về một phần của nhóm cụ thể.",
      "Dùng slightly / considerably / significantly + dạng so sánh hơn như more hoặc higher để chỉ mức chênh lệch.",
    ],
    meaning: "Từ chỉ lượng cho biết có bao nhiêu người, vật hoặc có một lượng bao nhiêu. Trạng từ chỉ mức độ cho biết chênh lệch nhỏ hay lớn.",
    use: "Dùng khi tóm tắt khảo sát hoặc so sánh kết quả mà không cần nêu số liệu chính xác cho từng ý.",
    examples: ["Một vài sinh viên chọn lớp buổi tối.", "Năm nay có nhiều sinh viên chọn lớp buổi sáng hơn đáng kể."],
  },
  "5-WR-93": {
    title: "Từ hạn định chỉ số lượng",
    quantityTable: [
      ["Danh từ đếm được số nhiều", "nhiều, một vài, rất ít, quá nhiều", "một vài cây, quá nhiều ô tô"],
      ["Danh từ không đếm được", "nhiều, một ít, quá nhiều", "một ít không gian, quá nhiều xe cộ"],
      ["Cả hai loại", "nhiều, hầu như không có, không có", "nhiều cây, nhiều xe cộ"],
    ],
    form: ["Much thường dùng trong câu hỏi và câu phủ định. A lot of thường dùng trong câu khẳng định.", "No cũng có thể đứng trước danh từ đếm được số ít: no bus (không có xe buýt)."],
    meaning: "Các từ hạn định này diễn tả số lượng từ không có, rất ít đến nhiều. Too cho biết số lượng vượt quá mức mong muốn.",
    use: "Dùng để mô tả những thay đổi và tình trạng. Xác định danh từ có đếm được hay không trước khi chọn từ hạn định.",
    examples: ["Trong bản quy hoạch cũ không có nhiều cây.", "Có quá nhiều xe cộ gần trường."],
  },
  "6-LS-111": {
    title: "Đưa ra lời khuyên bằng động từ khuyết thiếu trong câu điều kiện",
    form: [
      "Với điều kiện có thể xảy ra, dùng if + thì hiện tại đơn, sau đó là chủ ngữ + should / could / might + động từ nguyên mẫu.",
      "Khi đặt mình vào vị trí người khác để khuyên, dùng If I were you, I would + động từ nguyên mẫu. Thường đặt dấu phẩy khi mệnh đề if đứng đầu.",
    ],
    meaning: "Mệnh đề if nêu tình huống. Mệnh đề chính gợi ý việc nên làm trong tình huống đó.",
    use: "Dùng điều kiện có thật cho một vấn đề có thể xảy ra. Dùng If I were you để khuyên bằng cách đặt mình vào vị trí người nghe.",
    examples: ["Nếu thấy hồi hộp trước bài kiểm tra, bạn có thể đi dạo một lát.", "Nếu là bạn, tôi sẽ lên lịch ôn tập trước cuối tuần."],
  },
  "6-WR-111": {
    title: "Câu điều kiện ở hiện tại",
    form: [
      "Với điều kiện có thể xảy ra, dùng if + thì hiện tại đơn, sau đó là chủ ngữ + will hoặc một động từ khuyết thiếu phù hợp + động từ nguyên mẫu.",
      "Với điều kiện giả định, dùng if + thì quá khứ đơn, sau đó là chủ ngữ + would / might / could + động từ nguyên mẫu.",
    ],
    meaning: "Câu điều kiện có thật nêu một tình huống có khả năng xảy ra và kết quả của nó. Câu điều kiện giả định hình dung một tình huống khác với thực tế hoặc khó xảy ra ở hiện tại hay tương lai.",
    use: "Chọn cấu trúc theo cách bạn nhìn nhận tình huống. Trong cấu trúc giả định, dạng quá khứ cho thấy tình huống xa với thực tế.",
    examples: ["Nếu trường mở thêm một phòng học, sinh viên sẽ có chỗ làm việc yên tĩnh hơn.", "Nếu trường có ngân sách lớn hơn, trường có thể tuyển thêm một chuyên viên tư vấn."],
  },
  "7-LS-129": {
    title: "Thì hiện tại hoàn thành với trạng từ",
    formTables: {
      presentPerfect: ["Cô ấy đã chọn chủ đề rồi.", "Cô ấy vẫn chưa chọn chủ đề.", "Cô ấy đã chọn chủ đề chưa?", "Cô ấy đã chọn chủ đề nào?"],
    },
    form: [
      "Đặt already, ever và never trước quá khứ phân từ. Ever chủ yếu dùng trong câu hỏi.",
      "Đặt yet ở cuối câu hỏi hoặc mệnh đề phủ định. Trong câu phủ định, đặt still trước haven’t hoặc hasn’t.",
    ],
    meaning: "Thì hiện tại hoàn thành nói về trải nghiệm hoặc sự việc đã xảy ra khi thời điểm chính xác không quan trọng. Các trạng từ cho biết việc đó đã xảy ra hay vẫn đang được chờ đợi.",
    use: "Dùng để hỏi về trải nghiệm, nói việc gì đã xong và kiểm tra việc gì còn phải làm.",
    examples: ["Bạn đã bao giờ phát biểu trước đông người chưa?", "Tôi vẫn chưa viết xong phần ghi chú, nhưng tôi đã chọn chủ đề rồi."],
  },
  "7-WR-129": {
    title: "Thì hiện tại hoàn thành",
    formTables: {
      presentPerfect: ["Họ đã sống ở đây được năm năm.", "Họ sống ở đây chưa lâu.", "Họ đã sống ở đây được năm năm chưa?", "Họ đã sống ở đây bao lâu rồi?"],
    },
    form: ["Dùng for + khoảng thời gian và since + mốc bắt đầu.", "Dùng recently hoặc always để bổ sung thông tin về thời gian khi phù hợp."],
    meaning: "Thì hiện tại hoàn thành liên hệ một sự kiện, trải nghiệm hoặc trạng thái trong quá khứ với hiện tại mà không đặt nó vào một thời điểm quá khứ đã kết thúc.",
    use: "Dùng để mô tả một trạng thái còn tiếp diễn, một diễn biến gần đây hoặc kết quả nghiên cứu liên quan đến cuộc thảo luận hiện tại.",
    examples: ["Cô ấy đã sợ độ cao từ năm sáu tuổi.", "Gần đây, các nhà nghiên cứu đã xem xét giấc ngủ ảnh hưởng thế nào đến mức độ căng thẳng."],
  },
  "8-LS-147": {
    title: "Thì quá khứ tiếp diễn",
    formTables: {
      pastProgressive: ["Lúc đó họ đang đợi hướng dẫn viên.", "Lúc đó họ không đợi hướng dẫn viên.", "Lúc đó họ có đang đợi hướng dẫn viên không?", "Lúc đó họ đang đợi ai?"],
    },
    form: ["Kết hợp thì quá khứ tiếp diễn với thì quá khứ đơn bằng when hoặc while để kể về hai sự kiện."],
    meaning: "Thì quá khứ tiếp diễn cho biết một hành động đang diễn ra vào lúc đó. Thì quá khứ đơn có thể diễn tả sự kiện ngắn hơn xảy ra trong lúc đó hoặc xen ngang.",
    use: "Dùng thì quá khứ tiếp diễn để dựng bối cảnh, rồi dùng thì quá khứ đơn để kể điều xảy ra tiếp theo.",
    examples: ["Tôi đang băng qua đường thì đèn tắt.", "Trong lúc đợi hướng dẫn viên, chúng tôi nghe thấy ai đó kêu cứu."],
  },
  "8-WR-147": {
    title: "Thì quá khứ hoàn thành và thì quá khứ đơn",
    formTables: {
      pastPerfect: ["Nhóm đã phục chế xong bức tranh trước khi bảo tàng mở cửa.", "Nhóm chưa phục chế xong bức tranh trước khi bảo tàng mở cửa.", "Nhóm đã phục chế xong bức tranh trước khi bảo tàng mở cửa chưa?", "Nhóm đã phục chế thứ gì trước khi bảo tàng mở cửa?"],
      simplePast: ["Bảo tàng mở cửa lúc mười giờ.", "Bảo tàng không mở cửa lúc mười giờ.", "Bảo tàng có mở cửa lúc mười giờ không?", "Bảo tàng mở cửa khi nào?"],
    },
    form: ["Dùng thì quá khứ hoàn thành cho sự kiện xảy ra trước một mốc trong quá khứ. Dùng thì quá khứ đơn cho sự kiện diễn ra sau trong mạch kể chính."],
    meaning: "Thì quá khứ hoàn thành chỉ một sự kiện đã hoàn tất trước một mốc khác trong quá khứ. Thì quá khứ đơn đặt một sự kiện đã kết thúc vào mạch thời gian chính.",
    use: "Dùng thì quá khứ hoàn thành để làm rõ thứ tự khi câu chuyện đã nêu sự kiện xảy ra sau rồi mới nhắc đến sự kiện xảy ra trước.",
    examples: ["Khi bảo tàng mở cửa, nhóm đã phục chế xong bức tranh.", "Người phụ trách bảo tàng dẫn khách đến xem một căn phòng mà họ chưa từng thấy."],
  },
  "9-LS-165": {
    title: "Câu bị động với động từ khuyết thiếu",
    form: ["Chủ ngữ + động từ khuyết thiếu + be + quá khứ phân từ. Để tạo câu phủ định, đặt not sau động từ khuyết thiếu, như trong should not be removed."],
    meaning: "Động từ khuyết thiếu bổ sung ý về khả năng, lời khuyên hoặc thái độ khác. Thể bị động nhấn mạnh đối tượng chịu tác động.",
    use: "Dùng trong hướng dẫn hoặc mô tả quy trình khi người thực hiện hành động không được biết đến hoặc không quan trọng.",
    examples: ["Pin có thể được sạc vào ban ngày.", "Không nên bỏ pin cũ vào thùng rác sinh hoạt."],
  },
  "9-WR-165": {
    title: "Câu bị động ở thì hiện tại hoàn thành và quá khứ hoàn thành",
    formTables: {
      presentPerfectPassive: ["Ba công viên đã được mở cửa trong năm nay.", "Các công viên mới vẫn chưa được mở cửa.", "Các công viên mới đã được mở cửa chưa?", "Có bao nhiêu công viên đã được mở cửa trong năm nay?"],
      pastPerfectPassive: ["Tính đến trưa, rác thải đã được dọn đi.", "Tính đến trưa, rác thải vẫn chưa được dọn đi.", "Tính đến trưa, rác thải đã được dọn đi chưa?", "Rác thải đã được dọn đi từ lúc nào?"],
    },
    form: ["Dùng by + người hoặc tổ chức khi cần nêu rõ ai thực hiện hành động."],
    meaning: "Bị động ở thì hiện tại hoàn thành liên hệ hành động đã hoàn tất với hiện tại. Bị động ở thì quá khứ hoàn thành đặt hành động trước một mốc khác trong quá khứ. Cả hai nhấn mạnh đối tượng chịu tác động.",
    use: "Dùng các cấu trúc này trong báo cáo và phần kết luận khi kết quả hoặc đối tượng quan trọng hơn người thực hiện.",
    examples: ["Ba khu bảo tồn mới đã được thành lập trong năm nay.", "Khi cuộc kiểm tra bắt đầu, rác thải đã được dọn đi rồi."],
  },
  "10-LS-183": {
    title: "Câu hỏi gián tiếp",
    form: [
      "Cụm mở đầu + từ để hỏi + chủ ngữ + động từ. Với câu hỏi Yes/No, dùng if + chủ ngữ + động từ.",
      "Dùng trật tự câu trần thuật trong mệnh đề hỏi gián tiếp. Bỏ trợ động từ do, does hoặc did nếu chỉ dùng để tạo câu hỏi trực tiếp, rồi chia động từ chính theo thì tương ứng.",
    ],
    meaning: "Câu hỏi gián tiếp đặt câu hỏi sau một cụm mở đầu như Can you tell me hoặc Do you know để lời hỏi bớt trực tiếp.",
    use: "Dùng để hỏi thông tin một cách lịch sự, chẳng hạn khi hỏi nhân viên phòng khám hoặc nhờ người thuyết trình làm rõ một ý.",
    examples: ["Bạn có thể cho tôi biết phòng khám ở đâu không?", "Bạn có biết hiệu thuốc có mở cửa vào Chủ nhật không?"],
  },
  "10-WR-183": {
    title: "Câu tường thuật",
    form: [
      "Chủ ngữ + động từ tường thuật + (that) + mệnh đề. Điều chỉnh đại từ cho phù hợp với người nói và người nghe.",
      "Khi động từ tường thuật ở thì quá khứ, các cách lùi thì thường gặp là hiện tại đơn → quá khứ đơn, hiện tại hoàn thành hoặc quá khứ đơn → quá khứ hoàn thành, và will → would.",
    ],
    meaning: "Câu tường thuật kể lại điều người khác đã nói, khẳng định hoặc phát hiện bằng lời của người viết.",
    use: "Dùng để tóm tắt một cuộc phỏng vấn hoặc dẫn nghiên cứu trong bài luận. Chọn động từ tường thuật như reported, argued hoặc suggested tùy nội dung người nói truyền đạt.",
    examples: ["Các bác sĩ nói: «Chúng tôi đã thử nghiệm hệ thống mới.»", "Các bác sĩ cho biết họ đã thử nghiệm hệ thống mới."],
  },
};
