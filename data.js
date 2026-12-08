const danhNhanData = [
  {
    id: "chu-van-an",
    name: "Chu Văn An",
    sidebarIcon: "school",
    posterImage: "https://drive.google.com/thumbnail?id=1zFYPqzeE11TRbfLJtrQrVzHPrHs4kIHM&sz=w1600",
    infographicImage: "https://drive.google.com/thumbnail?id=1zFYPqzeE11TRbfLJtrQrVzHPrHs4kIHM&sz=w1600",
    quote: '"Ta chưa từng thấy người nào không có phẩm hạnh mà có thể dạy bảo người khác thành người có đức."',
    bioTitle: "Tiểu sử",
    bio: "Chu Văn An (1292 – 1370), tên thật là Chu An, tự là Linh Triệt, hiệu là Tiều Ẩn. Ông là một nhà giáo, thầy thuốc, đại quan dưới triều Trần. Được tôn vinh là \"Vạn thế sư biểu\" (Người thầy mẫu mực của muôn đời), ông nổi tiếng với sự cương trực, thanh liêm và học vấn uyên thâm.",
    lifespan: "1292 - 1370",
    hometown: "Thanh Trì, Thăng Long",
    image: "https://drive.google.com/thumbnail?id=1CHzhdWa3oHDaZcJ51InUXWL20f1KRz5e&sz=w1000",
    imageCaptionTitle: "Chân dung",
    imageTitle: "Vạn Thế Sư Biểu",
    imageDesc: "Ảnh chân dung danh nhân Chu Văn An.",
    achievements: [
      { title: "Thất trảm sớ", desc: "Tờ sớ đòi chém 7 nịnh thần, thể hiện khí tiết lẫm liệt của người trí thức trước cường quyền." },
      { title: "Trường tư thục Huỳnh Cung", desc: "Mở trường dạy học cho dân thường, không phân biệt giàu nghèo, đặt nền móng cho giáo dục tư nhân." },
      { title: "Tiều Ẩn thi tập", desc: "Để lại những áng thơ thanh cao, phản ánh tâm hồn yêu thiên nhiên và nỗi lòng với dân nước." }
    ],
    faqs: [
      "Vì sao ông được gọi là \"Vạn thế sư biểu\"?",
      "Thất trảm sớ gồm những ai?",
      "Chu Văn An đã dạy những vị vua nào?"
    ],
    title: "Vạn thế sư biểu",
    summary: "Người thầy vĩ đại của muôn đời, biểu tượng của nền giáo dục Việt Nam.",
    metadata: [
      { label: "Họ và tên", value: "Chu Văn An" },
      { label: "Tự", value: "Linh Triệt" },
      { label: "Hiệu", value: "Tiều Ẩn, Khang Tiết tiên sinh" },
      { label: "Thụy", value: "Văn Trinh" },
      { label: "Sinh - Mất", value: "1292 – 1370" },
      { label: "Quê quán", value: "Thanh Đàm (nay thuộc Thanh Trì, Hà Nội)" },
      { label: "UNESCO", value: "danh nhân văn hóa thế giới (2019)" }
    ],
    avatar: "https://drive.google.com/thumbnail?id=1CHzhdWa3oHDaZcJ51InUXWL20f1KRz5e&sz=w1000",
    headerAvatar: "https://drive.google.com/thumbnail?id=1CHzhdWa3oHDaZcJ51InUXWL20f1KRz5e&sz=w1000",
    chatAvatar: "https://drive.google.com/thumbnail?id=1CHzhdWa3oHDaZcJ51InUXWL20f1KRz5e&sz=w1000",
    chatRole: "chuyên gia lịch sử & văn hóa",
    gemLink: "https://gemini.google.com/gem/1XsVPSGgEq1dx9XuObJ9L53M8REIh1tOQ?usp=sharing",
    initialAIChat: `
      <h3 class="font-headline text-lg text-primary mb-3">Ngôi trường Huỳnh Cung – Nơi khởi nguồn đạo học</h3>
      <div class="space-y-4 text-on-surface/90 text-[15px] leading-relaxed font-body">
        <p>Chào bạn, rất hân hạnh được chia sẻ về một dấu ấn quan trọng trong sự nghiệp giáo dục của Vạn thế sư biểu Chu Văn An.</p>
        <p>Trường Huỳnh Cung được thầy Chu Văn An lập nên tại quê nhà (làng Quang Liệt, nay là Thanh Trì, Hà Nội) sau khi ông đỗ Thái học sinh nhưng từ chối ra làm quan ngay. Đây là một ngôi trường tư thục đặc biệt trong lịch sử phong kiến Việt Nam vì:</p>
        <ul class="list-none space-y-2 pl-2 border-l-2 border-primary-container">
          <li><strong class="text-primary font-semibold">Tinh thần hiếu học:</strong> Trường thu hút hàng nghìn học trò từ khắp nơi tìm đến, không phân biệt giàu nghèo, cốt ở cái tâm cầu đạo.</li>
          <li><strong class="text-primary font-semibold">Nghiêm túc trong đào tạo:</strong> Học trò của thầy Chu Văn An tại Huỳnh Cung nổi tiếng là những người tài đức vẹn toàn. Những người thành đạt như Phạm Sư Mạnh, Lê Quát khi về thăm thầy vẫn giữ lễ tiết rất mực kính cẩn.</li>
          <li><strong class="text-primary font-semibold">Tôn chỉ giáo dục:</strong> Thầy không chỉ dạy chữ mà còn dạy làm người, lấy "lễ" làm đầu, rèn luyện nhân cách và khí tiết của người quân tử.</li>
        </ul>
        <p>Ngày nay, di tích này vẫn được coi là biểu tượng cho truyền thống tôn sư trọng đạo của dân tộc ta. Bạn có muốn tìm hiểu thêm về các môn học mà thầy Chu Văn An đã giảng dạy tại đây không?</p>
      </div>`,
    suggestedQuestions: [
      { icon: "school", text: "Vì sao ông được gọi là \"Vạn thế sư biểu\"?", answer: "Người đời tôn vinh ta là \"Vạn thế sư biểu\" (người thầy chuẩn mực của muôn đời) bởi trọn đời ta cống hiến cho sự nghiệp giáo dục, không màng danh lợi, dũng cảm dâng Thất trảm sớ khuyên can vua, và đào tạo nên nhiều nhân tài giữ rường cột cho quốc gia như Phạm Sư Mạnh, Lê Quát." },
      { icon: "gavel", text: "Thất trảm sớ gồm những ai?", answer: "Tuy sử cũ không ghi lại danh tính cụ thể của 7 tên nịnh thần này, nhưng đó đều là những kẻ lạm quyền, bất tài, khiến triều đình nhiễu nhương, bá tánh lầm than. Ta dâng sớ yêu cầu chém đầu chúng để giữ vững ngai vàng vua Trần và an lòng dân." },
      { icon: "diamond", text: "Chu Văn An đã dạy những vị vua nào?", answer: "Lúc sinh thời làm Tư nghiệp Quốc Tử Giám, ta từng trực tiếp dạy dỗ học trò là Thái tử Trần Vượng, tức vua Trần Hiến Tông sau này." },
      { icon: "explore", text: "Thầy dạy những môn học gì?", answer: "Ta chủ yếu giảng dạy Tứ thư, Ngũ kinh của Nho giáo, đồng thời nhấn mạnh vào chữ 'Lý' và chữ 'Tâm'. Học trò phải rèn luyện đạo đức, giữ vững khí tiết quân tử trước khi mong ra giúp đời." },
      { icon: "history_edu", text: "\"Thất trảm sớ\" là gì?", answer: "Đó là bản tấu ta dâng lên vua Trần Dụ Tông vào năm 1369, yêu cầu chém đầu 7 tên nịnh thần lũng đoạn triều đình. Rất tiếc vua không nghe, ta liền cởi áo trả triều phục, lui về núi Phượng Hoàng ở ẩn." },
      { icon: "location_on", text: "Vị trí trường Huỳnh Cung hiện nay?", answer: "Trường Huỳnh Cung nằm trên gò miếu Cung, thuộc làng Quang Liệt, nay là thôn Huỳnh Cung, xã Tam Hiệp, huyện Thanh Trì, thành phố Hà Nội." }
    ],
    resources: [
      {
        categoryTitle: "Khối tư liệu video",
        categoryDesc: "Dùng cho phần giới thiệu bối cảnh, tiểu sử và nơi thờ tự",
        items: [
          {
            title: "TÓM TẮT LỊCH SỬ NHÀ TRẦN PHẦN 21 NEW 2022",
            desc: "Dùng để minh họa bối cảnh lịch sử, xã hội thời nhà Trần - thời đại mà Chu Văn An sinh sống và làm việc",
            link: "https://www.youtube.com/results?search_query=T%C3%93M+T%E1%BA%AET+L%E1%BB%8ACH+S%E1%BB%AC+NH%C3%80+TR%E1%BA%A6N+PH%E1%BA%A6N+21+NEW+2022",
            type: "video"
          },
          {
            title: "Video tư liệu về thầy Chu Văn An",
            desc: "Cung cấp các thước phim tư liệu tổng quan về cuộc đời, các giai đoạn phát triển và sự nghiệp của danh nhân",
            link: "https://www.youtube.com/results?search_query=Video+t%C6%B0+li%E1%BB%87u+v%E1%BB%81+th%E1%BA%A7y+Chu+V%C4%83n+An",
            type: "video"
          },
          {
            title: "Văn Miếu Quốc Tử Giám",
            desc: "Video minh họa trực quan không gian Văn Miếu Quốc Tử Giám, nơi ông được thờ phụng",
            link: "https://www.youtube.com/results?search_query=V%C4%83n+Mi%E1%BA%BFu+Qu%E1%BB%91c+T%E1%BB%AD+Gi%C3%A1m",
            type: "video"
          }
        ]
      },
      {
        categoryTitle: "Khối hình ảnh Tiểu sử, Sự nghiệp và Đóng góp",
        categoryDesc: "Dùng cho trang chủ hoặc phần chi tiết cuộc đời",
        items: [
          {
            title: "Sơ đồ tư duy",
            desc: "Tóm tắt trực quan 3 giai đoạn cuộc đời và các hoạt động tiêu biểu của ông",
            link: "https://drive.google.com/file/d/1p9eJ6eg5jfY-u6PZCyw0kWbuR4igZQhe/view?usp=drive_link",
            thumbnail: "https://drive.google.com/thumbnail?id=1p9eJ6eg5jfY-u6PZCyw0kWbuR4igZQhe&sz=w1000",
            type: "image"
          },
          {
            title: "Mở trường dạy học - Huỳnh Cung",
            desc: "Minh họa cho đóng góp mở trường dân lập và phát triển giáo dục nước nhà",
            link: "https://drive.google.com/file/d/1GtwazRrdzR9yiruEayKC33ibrYRanGFq/view?usp=drive_link",
            thumbnail: "https://drive.google.com/thumbnail?id=1GtwazRrdzR9yiruEayKC33ibrYRanGFq&sz=w1000",
            type: "image"
          },
          {
            title: "Mộc bản Ngự chế Việt sử...",
            desc: "Minh chứng lịch sử: Vua Trần Minh Tông cử ông làm Tư nghiệp Quốc Tử Giám",
            link: "https://drive.google.com/file/d/15xncc3i7NtQo_B8KOOotfXG4QRJocU03/view?usp=drive_link",
            thumbnail: "https://drive.google.com/thumbnail?id=15xncc3i7NtQo_B8KOOotfXG4QRJocU03&sz=w1000",
            type: "image"
          },
          {
            title: "Y học, Văn học, Tư tưởng",
            desc: "Phần nói về tác phẩm thi ca, y học hoặc bộ sách 'Tứ thư thuyết ước'",
            link: "https://drive.google.com/file/d/1hidEACpzPaqNrcOlPMdMaymRZvPF-QQi/view?usp=drive_link",
            thumbnail: "https://drive.google.com/thumbnail?id=1hidEACpzPaqNrcOlPMdMaymRZvPF-QQi&sz=w1000",
            type: "image"
          }
        ]
      },
      {
        categoryTitle: "Khối hình ảnh Đánh giá và Vinh danh",
        categoryDesc: "Dùng cho phần Tôn vinh, UNESCO vinh danh",
        items: [
          {
            title: "Ảnh tượng Chu Văn An (H17)",
            desc: "Tượng danh nhân",
            link: "https://drive.google.com/file/d/1f3TrS4l9uKvYXCBZ2sIXCSVuLVyOdA7D/view?usp=sharing",
            thumbnail: "https://drive.google.com/thumbnail?id=1f3TrS4l9uKvYXCBZ2sIXCSVuLVyOdA7D&sz=w1000",
            type: "image"
          },
          {
            title: "Sự kiện UNESCO vinh danh",
            desc: "Minh họa quá trình vinh danh Chu Văn An là danh nhân văn hóa thế giới",
            link: "https://drive.google.com/file/d/1MtNtGHGjWW--Vmz2_yHXSFPI0AuW0hqt/view?usp=drive_link",
            thumbnail: "https://drive.google.com/thumbnail?id=1MtNtGHGjWW--Vmz2_yHXSFPI0AuW0hqt&sz=w1000",
            type: "image"
          },
          {
            title: "Hội thảo khoa học (H4)",
            desc: "Tư liệu sự kiện 'Con người và sự nghiệp danh nhân Chu Văn An'",
            link: "https://drive.google.com/drive/u/0/folders/17j7hKZVGgulIcdGhmA6iDi83Zsu5Iuz9",
            type: "folder"
          },
          {
            title: "Đại Việt sử ký toàn thư",
            desc: "Ghi chép ca ngợi tính cương nghị, thẳng thắn của ông",
            link: "https://drive.google.com/file/d/1L01WzN0lvbr93vjgeIAcgNZvFaMF73xX/view?usp=drive_link",
            thumbnail: "https://drive.google.com/thumbnail?id=1L01WzN0lvbr93vjgeIAcgNZvFaMF73xX&sz=w1000",
            type: "image"
          },
          {
            title: "Nhà sử học Ngô Sỹ Liên",
            desc: "Lời khen, ca ngợi đại đức của Chu Văn An",
            link: "https://drive.google.com/file/d/1yEcv27N5IXyg07SKw7YRVVYyt1R5vVJm/view?usp=drive_link",
            thumbnail: "https://drive.google.com/thumbnail?id=1yEcv27N5IXyg07SKw7YRVVYyt1R5vVJm&sz=w1000",
            type: "image"
          },
          {
            title: "Phan Huy Chú ca ngợi",
            desc: "'Học nghiệp thuần túy, tiết tháo cao thượng'",
            link: "https://drive.google.com/file/d/1q_qz_IrABvmZ-nCX2Vokgp38dtZcLqeL/view?usp=drive_link",
            thumbnail: "https://drive.google.com/thumbnail?id=1q_qz_IrABvmZ-nCX2Vokgp38dtZcLqeL&sz=w1000",
            type: "image"
          },
          {
            title: "Đại diện UNESCO chia sẻ",
            desc: "Trích bài nói chuyện của ông Michael Croft về di sản công lý và giáo dục",
            link: "https://drive.google.com/file/d/1WyhC4wV5Ool0VnNXKC7zIySvySLNyTA-/view?usp=drive_link",
            thumbnail: "https://drive.google.com/thumbnail?id=1WyhC4wV5Ool0VnNXKC7zIySvySLNyTA-&sz=w1000",
            type: "image"
          }
        ]
      },
      {
        categoryTitle: "Khối hình ảnh Di sản, Di tích và Tưởng niệm",
        categoryDesc: "Dùng cho trang/thư viện Di sản",
        items: [
          {
            title: "Đền thờ tại Hải Dương (H6)",
            link: "https://drive.google.com/file/d/1CqEQgSzBSnWGpR2mT4nJ36Lq2WTbB96K/view?usp=sharing",
            thumbnail: "https://drive.google.com/thumbnail?id=1CqEQgSzBSnWGpR2mT4nJ36Lq2WTbB96K&sz=w1000",
            type: "image"
          },
          {
            title: "Hoạt động sáng tác (H7)",
            link: "https://drive.google.com/file/d/17RsNRX5F5lLqBBAAldAkq8F7MiBg8QfQ/view?usp=sharing",
            thumbnail: "https://drive.google.com/thumbnail?id=17RsNRX5F5lLqBBAAldAkq8F7MiBg8QfQ&sz=w1000",
            type: "image"
          },
          {
            title: "Triển lãm Thượng tường Sơn Đẩu (H8)",
            link: "https://drive.google.com/file/d/1xyhBuDTM0VmoN7n6EwDDFN0vPyooSXtH/view?usp=sharing",
            thumbnail: "https://drive.google.com/thumbnail?id=1xyhBuDTM0VmoN7n6EwDDFN0vPyooSXtH&sz=w1000",
            type: "image"
          },
          {
            title: "Lăng mộ Chu Văn An (H9)",
            link: "https://drive.google.com/file/d/1YJI0h_q5DP5bdIK3jhGh9X9jMjuS-DGk/view?usp=sharing",
            thumbnail: "https://drive.google.com/thumbnail?id=1YJI0h_q5DP5bdIK3jhGh9X9jMjuS-DGk&sz=w1000",
            type: "image"
          },
          {
            title: "Lễ dâng hương (H11)",
            desc: "Giáo viên & Học sinh",
            link: "https://drive.google.com/file/d/16uBxnSqxTsodxn8XLaxH62xwYSXlxTcg/view?usp=sharing",
            thumbnail: "https://drive.google.com/thumbnail?id=16uBxnSqxTsodxn8XLaxH62xwYSXlxTcg&sz=w1000",
            type: "image"
          },
          {
            title: "Toàn cảnh gian thờ (H12)",
            link: "https://drive.google.com/file/d/1Yn0usHJBPCMpe-a_WXAf5VkUSGAKsB85/view?usp=sharing",
            thumbnail: "https://drive.google.com/thumbnail?id=1Yn0usHJBPCMpe-a_WXAf5VkUSGAKsB85&sz=w1000",
            type: "image"
          },
          {
            title: "Trường Đại Học Chu Văn An (H13)",
            link: "https://drive.google.com/file/d/1DsUn_5DTADLrJ445V59r0vKnFmWsRE-5/view?usp=sharing",
            thumbnail: "https://drive.google.com/thumbnail?id=1DsUn_5DTADLrJ445V59r0vKnFmWsRE-5&sz=w1000",
            type: "image"
          },
          {
            title: "Trao giải thi sáng tác (H14)",
            link: "https://drive.google.com/file/d/161RMJ8c8y23nykC97g19ZDLtbaUEqamf/view?usp=sharing",
            thumbnail: "https://drive.google.com/thumbnail?id=161RMJ8c8y23nykC97g19ZDLtbaUEqamf&sz=w1000",
            type: "image"
          },
          {
            title: "Sách viết về danh nhân (H15)",
            link: "https://drive.google.com/file/d/1x2vUgzyfD6AAYuxKjsDDK2GLx0PGLpU6/view?usp=sharing",
            thumbnail: "https://drive.google.com/thumbnail?id=1x2vUgzyfD6AAYuxKjsDDK2GLx0PGLpU6&sz=w1000",
            type: "image"
          },
          {
            title: "Khán thờ sơn son thếp vàng & tượng thờ (H16)",
            desc: "Tại đền Thanh Liệt",
            link: "https://drive.google.com/file/d/1W5nl_TAPvvh9ny5GKa2-pB48sCG8eicA/view?usp=sharing",
            thumbnail: "https://drive.google.com/thumbnail?id=1W5nl_TAPvvh9ny5GKa2-pB48sCG8eicA&sz=w1000",
            type: "image"
          }
        ]
      }
    ],
    learningModules: [
      {
        id: "s2",
        type: "text_media",
        title: "2. Bối cảnh thời đại",
        html: "<p>Chu Văn An sống vào cuối thời nhà Trần – một giai đoạn có nhiều biến động về chính trị, xã hội và giáo dục ở Đại Việt: triều chính rốn ren, kinh tế - xã hội khó khăn. Cũng trong thời kỳ này, Nho giáo phát triển, đóng vai trò quan trọng, tạo điều kiện cho các trí thức Nho học tham gia vào việc triều chính, ảnh hưởng sâu sắc đến tư tưởng và hành động của ông.</p>",
        media: { type: "video", url: "https://youtu.be/v064-uFUAcQ?si=8A7XR6dZe5Y4VcyI" }
      },
      {
        id: "s3",
        type: "text_media",
        title: "3. Cuộc đời",
        html: "<p>Chu Văn An (1292 – 1370), tên hiệu là Tiều Ẩn, tên chữ là Linh Triệt, người làng Quang Liệt (nay là thôn Văn), xã Thanh Liệt, huyện Thanh Trì, Hà Nội. Cuộc đời và sự nghiệp của Chu Văn An để lại cho chúng ta một nhân cách lớn của một nhà trí thức lớn. Sức mạnh tinh thần phong phú giúp Chu Văn An sống một cuộc đời đầy ý nghĩa, tự tại, tự tôn trong bối cảnh xã hội rối ren đương thời. Cho đến nay, Chu Văn An vẫn được coi là một trong những vị Tư nghiệp đầu tiên của Quốc Tử Giám, có nhiều dấu ấn với Văn Miếu Quốc Tử Giám và nền Quốc học nước nhà thế kỷ XIV.</p><p class='mt-3'>Theo Đại Việt sử ký toàn thư, Chu Văn An \"tính cương nghị, thẳng thắn, sửa mình trong sạch, không cầu lợi lộc\". Ông ở nhà đọc sách, học vấn tinh thông, nổi tiếng gần xa, \"học trò đầy cửa, thường có kẻ đỗ đại khoa\".</p><p class='mt-3'>Các học trò đến với lớp học không chỉ vì biết thầy Chu Văn An tinh thông Nho học mà còn vì nể phục, trân trọng khí chất thanh cao, tấm lòng trung hiếu với dân, với nước không màng danh vọng. Học trò của thầy có nhiều người đã đỗ đạt và làm quan trong triều đình được sử sách nhắc tới như Phạm Sư Mãnh, Lê Quát.</p>",
        media: { type: "video", url: "https://youtu.be/JSsTk6ui0-M?si=x-fme0i15Uuuixh4" },
        task: "Xây dựng thẻ hồ sơ thông tin về danh nhân Chu Văn An với những tiêu chí cơ bản sau: Họ và tên, tự, nơi sinh, gia đình,…",
        taskUrl: "https://aseanmotbian.my.canva.site/taothedanhnhan"
      },
      {
        id: "s4",
        type: "text_media",
        title: "4. Sự nghiệp – hoạt động",
        html: "<p>Cuộc đời của Chu Văn An được chia làm 3 giai đoạn:</p><ul class='list-disc pl-5 mt-2 space-y-2'><li>Giai đoạn sau khi đỗ Thái học sinh (tương đương với Tiến sĩ), Chu Văn An không ra làm quan mà về Huỳnh Cung mở trường dạy học, thu hút được nhiều học trò.</li><li>Giai đoạn được vua Trần Minh Tông (1300-1357) mời ông ra làm tư nghiệp Quốc tử giám, dạy cho Thái tử Trần Vượng, tức là vua Trần Hiến Tông;</li><li>Giai đoạn thoái lui ở núi Phượng Hoàng (Chí Linh, Hải Dương): Theo Đại Việt sử ký toàn thư, sau khi dâng Thất trảm sớ nhưng không được vua trả lời, Chu Văn An rời kinh thành về vùng đất Chí Linh mở trường tiếp tục dạy học, lấy hiệu là Tiều Ẩn.</li></ul><p class='mt-3'>Sau khi Chu Văn An mất, ông được triều đình truy tặng tước Văn Trinh Công, được ban tên thụy là Khang Tiết và thờ ở Văn Miếu.</p>",
        media: { type: "image", src: "https://drive.google.com/thumbnail?id=1p9eJ6eg5jfY-u6PZCyw0kWbuR4igZQhe&sz=w1000", url: "https://drive.google.com/file/d/1p9eJ6eg5jfY-u6PZCyw0kWbuR4igZQhe/view?usp=drive_link" },
        task: "Vẽ sơ đồ tư duy tóm tắt sự nghiệp, hoạt động tiêu biểu của danh nhân Chu Văn An.",
        taskUrl: "https://aseanmotbian.my.canva.site/sodotuduy"
      },
      {
        id: "s5",
        type: "complex",
        title: "5. Đóng góp nổi bật danh nhân",
        blocks: [
          {
            type: "text_media",
            title: "Nhà giáo dục kiệt xuất",
            html: "<p>Mở trường dân lập dạy cho nhân dân, đào tạo ra nhiều nhân tài cho đất nước. Học trò đến học ở trường Huỳnh Cung khá đông với khoảng 3.000 người, có nhiều người đỗ đạt và làm quan to trong triều (như Nhập nội Hành khiển Lê Quát hay Phạm Sư Mạnh). Qua đó, thầy đã đóng vai trò quan trọng mở rộng cơ hội học tập cho bình dân, không chỉ dành cho quý tộc. Đây cũng là bước mở đầu cho sự đa dạng hình thức cơ sở giáo dục nước nhà.</p>",
            media: { type: "image", src: "https://drive.google.com/thumbnail?id=1GtwazRrdzR9yiruEayKC33ibrYRanGFq&sz=w1000", url: "https://drive.google.com/file/d/1GtwazRrdzR9yiruEayKC33ibrYRanGFq/view?usp=drive_link" }
          },
          {
            type: "text_media",
            title: "Giữ chức Tư nghiệp Quốc Tử Giám",
            html: "<p>Đến thời vua Trần Minh Tông, ông được mời ra làm Tư nghiệp Quốc Tử Giám, trông coi việc học của cả nước và trực tiếp giảng dạy cho hai Thái tử.</p>",
            media: { type: "image", src: "https://drive.google.com/thumbnail?id=15xncc3i7NtQo_B8KOOotfXG4QRJocU03&sz=w1000", url: "https://drive.google.com/file/d/15xncc3i7NtQo_B8KOOotfXG4QRJocU03/view?usp=drive_link", caption: "Mộc bản sách Ngự chế Việt sử tổng vịnh tập" }
          },
          {
            type: "text_media",
            title: "Đóng góp trong Văn học, Y học và Tư tưởng",
            html: "<p>Trong thời gian lui về ở ẩn, ông còn nghiên cứu y học, chữa bệnh cho dân và làm thơ. Ông là tác giả của “Tứ thư thuyết ước”, tóm tắt 4 bộ sách lớn làm giáo trình giảng dạy.</p>",
            media: { type: "image", src: "https://drive.google.com/thumbnail?id=1hidEACpzPaqNrcOlPMdMaymRZvPF-QQi&sz=w1000", url: "https://drive.google.com/file/d/1hidEACpzPaqNrcOlPMdMaymRZvPF-QQi/view?usp=drive_link" }
          },
          {
            type: "table_task",
            task: "Tìm hiểu về đóng góp của Chu Văn An trên các lĩnh vực bằng cách suy nghĩ hoàn thành bảng sau:",
            taskUrl: "https://aseanmotbian.my.canva.site/timhieudonggopdanhnhan",
            headers: ["Lĩnh vực", "Thành tựu", "Ý nghĩa"],
            rows: [
              ["Giáo dục", "...", "..."],
              ["Văn học", "...", "..."],
              ["Y học", "...", "..."],
              ["Tư tưởng", "...", "..."]
            ]
          }
        ]
      },
      {
        id: "s6",
        type: "text_media",
        title: "6. Lịch sử vinh danh",
        html: "<p>Sau khi Chu Văn An mất, ông được thờ ở Văn Miếu, xem ông ngang hàng với những bực Thánh hiền ngày xưa.</p><p class='mt-3'>Tháng 11/2019, Chu Văn An được Đại hội đồng UNESCO thế giới vinh danh là danh nhân văn hóa thế giới và ra Nghị quyết cùng Việt Nam kỷ niệm 650 năm ngày mất vào năm 2020 để ghi nhận và tưởng nhớ những đóng góp của ông.</p>",
        media: { type: "image", src: "https://drive.google.com/thumbnail?id=1MtNtGHGjWW--Vmz2_yHXSFPI0AuW0hqt&sz=w1000", url: "https://drive.google.com/file/d/1MtNtGHGjWW--Vmz2_yHXSFPI0AuW0hqt/view?usp=drive_link" }
      },
      {
        id: "s7",
        type: "table_task",
        title: "7. Sự kiện biểu dương",
        headers: ["STT", "Tên Hội thảo", "Địa điểm", "Thời gian", "Cấp"],
        rows: [
          ["1", "Hội thảo khoa học Danh nhân Chu Văn An – Con người và Sự nghiệp", "Trung tâm VHKH Văn Miếu", "6/4/2018", "Quốc gia"]
        ],
        task: "Đóng vai là ban tổ chức, hãy lên kế hoạch cho một cuộc hội thảo khoa học về danh nhân Chu Văn An tại trường của bạn.",
        taskUrl: "https://aseanmotbian.my.canva.site/hoatdonghoctap"
      },
      {
        id: "s8",
        type: "complex",
        title: "8. Đánh giá về danh nhân",
        blocks: [
          {
            type: "text_media",
            title: "Đại Việt sử ký toàn thư",
            html: "<p>Chu Văn An \"tính cương nghị, thẳng thắn, sửa mình trong sạch, không cầu lợi lộc\".</p>",
            media: { type: "image", src: "https://drive.google.com/thumbnail?id=1L01WzN0lvbr93vjgeIAcgNZvFaMF73xX&sz=w1000", url: "https://drive.google.com/file/d/1L01WzN0lvbr93vjgeIAcgNZvFaMF73xX/view?usp=drive_link" }
          },
          {
            type: "text_media",
            title: "Nhà sử học Phan Huy Chú",
            html: "<p>\"Ông học nghiệp thuần túy, tiết tháo cao thượng... thực là một bậc nho tông ở nước Việt ta, tiếng tăm lưu truyền mãi được tôn kính, bực hiền nhân đều không ai bằng.\"</p>"
          },
          {
            type: "text_media",
            title: "Sử học gia Ngô Sỹ Liên",
            html: "<p>\"Người chịu để tâm đến đại đức, suy nghĩ đến việc giúp Vua nêu đức tốt cho dân được nhờ ơn, Chu Văn An ở đời Trần có lẽ gần được như thế…\"</p>"
          },
          {
            type: "text_media",
            title: "Đại diện UNESCO",
            html: "<p>\"Chúng ta hãy coi giáo dục là một sự nghiệp suốt đời quan trọng và cần thiết cho sự phát triển bền vững của bản thân, của gia đình, của cộng đồng và của toàn dân tộc.\"</p>"
          }
        ]
      },
      {
        id: "s9",
        type: "text_media",
        title: "9. Di sản để lại",
        html: "<p>Người dân vùng quê Thanh Đàm thờ ông làm Thành hoàng và gọi là đức Thánh Chu. Nhiều nơi trong nước có di tích thờ phụng ông, như đền Thanh Liệt, Văn Điển, đền Phượng Sơn ở Chí Linh...</p><p class='mt-3'>Nhân dân Thủ đô cũng lấy tên ông để đặt tên cho một đường phố và một trường trung học lớn của Hà Nội. Trung tâm Văn Miếu thường xuyên tổ chức chuyên đề thiết kế, sáng tác về thầy.</p>",
        task: "Đóng vai là hướng dẫn viên du lịch, hãy giới thiệu về một di tích thờ phụng, tưởng niệm danh nhân Chu Văn An mà em biết.",
        taskUrl: "https://aseanmotbian.my.canva.site/emlamhuongdanviendulich"
      },
      {
        id: "s10",
        type: "game",
        title: "10. Trò chơi Canva",
        html: "<p>Tham gia trò chơi Canva tương tác chuyên đề về Chu Văn An.</p>",
        link: "#",
        status: "Sắp ra mắt",
        taskUrl: "https://aseanmotbian.my.canva.site/tracnghiem"
      },
      {
        id: "s11",
        type: "quiz",
        title: "11. Trắc nghiệm đúng/sai",
        taskUrl: "https://aseanmotbian.my.canva.site/tracnghiemdungsai",
        questions: [
          { q: "Chu Văn An là một nhà Nho tiêu biểu của tầng lớp sĩ phu Việt Nam hơn 600 năm trước.", a: "Đ", text: "Câu 1 a" },
          { q: "Trong bối cảnh chính sự suy đồi, Chu Văn An đã dâng sớ xin nhà vua xử chém bảy tên nịnh thần.", a: "Đ", text: "Câu 1 b" },
          { q: "Sau khi dâng sớ, nhà vua lập tức chấp thuận và xử chém bảy tên nịnh thần.", a: "S", text: "Câu 1 c" },
          { q: "Khi đề nghị không được chấp nhận, Chu Văn An từ quan và trở về mở trường dạy học.", a: "Đ", text: "Câu 1 d" },
          { q: "Sau khi Chu Văn An qua đời, vua Trần Nghệ Tông đặt tên thụy cho ông là Văn Trinh.", a: "Đ", text: "Câu 2 a" },
          { q: "Chu Văn An được UNESCO vinh danh vào năm 2000.", a: "S", text: "Câu 3 a" },
          { q: "Chu Văn An đã nêu ra 4 quan điểm đạo đức nhà giáo gồm: cùng lý, chính tâm, tịch tà và cự bế.", a: "Đ", text: "Câu 4 a" }
        ]
      },
      {
        id: "s12",
        type: "integration",
        title: "12. Tích hợp liên môn",
        subjects: [
          {
            name: "Lịch sử 5 - Triều Trần",
            html: "<p>Nhà Trần được thành lập năm 1226. Dưới thời nhà Trần, giáo dục khoa cử tiếp tục được quan tâm. Nhà nước mở rộng trường học và chọn được nhiều nhân tài, trong đó có Chu Văn An.</p>",
            task: "Học trò của Chu Văn An có người làm quan to, nhưng về thăm thầy vẫn giữ lễ. Điều này dạy ta bài học gì về 'Tôn sư trọng đạo'?"
          },
          {
            name: "GDCD 7 - Bảo tồn di sản văn hóa",
            html: "<p>Văn Miếu - Quốc Tử Giám là công trình cổ xưa dạy học và thờ kính Khổng Tử, hiền tài Nho học. Tượng đồng thầy Chu Văn An được đặt ở vị trí trung tâm tại Nhà Thái Học.</p>",
            task: "Kể tên một số giải pháp nhằm bảo tồn di sản văn hóa như Văn Miếu Quốc Tử Giám."
          }
        ]
      }
    ]
  },
  {
    id: "nguyen-trai",
    name: "Nguyễn Trãi",
    sidebarIcon: "history_edu",
    posterImage: "https://drive.google.com/thumbnail?id=1Tz8kbLXOaKXofic3Ufx-f0dLY3NDP4_u&sz=w1600",
    infographicImage: "https://drive.google.com/thumbnail?id=1Tz8kbLXOaKXofic3Ufx-f0dLY3NDP4_u&sz=w1600",
    title: "Mưu phạt tâm công",
    quote: '"Việc nhân nghĩa cốt ở yên dân / Quân điếu phạt trước lo trừ bạo."',
    bioTitle: "Tiểu sử",
    bio: "Nguyễn Trãi (1380–1442), hiệu Ức Trai, là đại công thần khai quốc nhà Lê sơ. Ông là nhà quân sự, chính trị, ngoại giao và nhà văn hóa kiệt xuất của dân tộc. Tư tưởng \"nhân nghĩa\" và chiến lược \"đánh vào lòng người\" của ông đã góp phần quyết định vào thắng lợi của cuộc khởi nghĩa Lam Sơn, đánh đuổi giặc Minh, giành lại độc lập cho Tổ quốc.",
    lifespan: "1380 - 1442",
    hometown: "Nhị Khê, Thường Tín",
    image: "https://drive.google.com/thumbnail?id=1EEpTa_Y6VGhHyikhF7_3CaDwqLR1_AiX&sz=w1000",
    imageCaptionTitle: "Tầm vóc vĩ đại",
    imageTitle: "Bình Ngô đại cáo",
    imageDesc: "Áng thiên cổ hùng văn tuyên bố nền độc lập tự chủ của Đại Việt.",
    achievements: [
      { title: "Bình Ngô Sách", desc: "Dâng kế sách vạch ra chiến lược đánh giặc cứu nước lấy nhân nghĩa làm gốc." },
      { title: "Bình Ngô đại cáo", desc: "Soạn thảo tác phẩm vĩ đại, được xem là bản Tuyên ngôn Độc lập lần thứ 2 của nước ta." },
      { title: "Di sản văn hóa", desc: "Để lại di sản đồ sộ (Quốc âm thi tập, Ức Trai thi tập). Được UNESCO vinh danh năm 1980." }
    ],
    faqs: [
      "Tại sao Nguyễn Trãi lại chọn chủ trương 'Mưu phạt tâm công'?",
      "Hoàn cảnh nào khiến ngài viết Bình Ngô đại cáo?",
      "Quan niệm của ông về 'Nhân Nghĩa' là gì?"
    ],
    chatAvatar: "https://drive.google.com/thumbnail?id=1EEpTa_Y6VGhHyikhF7_3CaDwqLR1_AiX&sz=w1000",
    headerAvatar: "https://drive.google.com/thumbnail?id=1EEpTa_Y6VGhHyikhF7_3CaDwqLR1_AiX&sz=w1000",
    chatRole: "Anh hùng dân tộc & Nhà văn hóa",
    gemLink: "https://gemini.google.com/gem/1jWcatr4yyM_6e3jG7cTvUzoWs10A3I9K?usp=sharing",
    initialAIChat: `
      <h3 class="font-headline text-lg text-primary mb-3">Tư Tưởng Nhân Nghĩa Thời Loạn</h3>
      <div class="space-y-4 text-on-surface/90 text-[15px] leading-relaxed font-body">
        <p>Chào bạn, ta là Nguyễn Trãi, hay còn gọi là Ức Trai. Ta đã chứng kiến cảnh binh đao khói lửa, cả một đời này mong sao cho dân chúng được an cư lạc nghiệp, thái bình thịnh trị.</p>
        <p>Để đánh giặc cường minh, ta chọn 'Mưu phạt tâm công' (đánh vào lòng người) thay vì chỉ dùng đao gươm tương sát. Vạn vật trên đời đều bị khuất phục bởi lòng nhân từ, chứ không phải gươm giáo vô tình.</p>
        <p>Bạn mong muốn nghe ta kể về áng thiên cổ hùng văn Bình Ngô đại cáo hay cảnh sắc thanh bình tựa thiền môn nơi Côn Sơn thanh tịnh?</p>
      </div>`,
    suggestedQuestions: [
      { icon: "psychology", text: "Tại sao Nguyễn Trãi lại chọn chủ trương 'Mưu phạt tâm công'?", answer: "Ta chọn sách lược này vì đánh thành là hạ sách, đánh vào lòng người mới là thượng sách. Nếu dùng binh đao thì trăm họ lầm than, còn thức tỉnh kẻ thù bằng lý lẽ nhân nghĩa thì địch sẽ tự cởi giáp quy hàng, bớt đổ máu mà vẫn giành được thái bình." },
      { icon: "book", text: "Hoàn cảnh nào khiến ngài viết Bình Ngô đại cáo?", answer: "Sau khi vương triều Minh chấp nhận rút quân cởi giáp, ta phụng mệnh Lê Lợi thảo bản đại cáo này vào đầu năm 1428 để bá cáo với toàn thiên hạ rằng nước Việt ta đã giành lại độc lập, non sông thu về một mối." },
      { icon: "diversity_1", text: "Quan niệm của ông về 'Nhân Nghĩa' là gì?", answer: "Với ta, phàm việc nhân nghĩa trước tiên phải là yên dân. Kẻ làm tướng, làm quan phải lo cho dân được bình an, ấm no; còn việc dấy binh trừng phạt cũng chỉ nhằm mục đích duy nhất là trừ khử bạo tàn, bảo vệ dân chúng ('Việc nhân nghĩa cốt ở yên dân, Quân điếu phạt trước lo trừ bạo')." },
      { icon: "psychology", text: "Chủ trương 'Mưu phạt tâm công' là gì?", answer: "Đó là sách lược đánh giặc bằng mưu trí và thu phục lòng người. Thay vì chỉ dùng binh đao phá thành, ta dùng lý lẽ nhân nghĩa để thuyết phục, khiến địch tự giác quy hàng, tránh cảnh đổ máu cho cả đôi bên." },
      { icon: "book", text: "Hoàn cảnh viết Bình Ngô đại cáo?", answer: "Ta viết bản cáo này vào đầu năm 1428, sau khi khởi nghĩa Lam Sơn toàn thắng, triều Minh rút quân. Đây là bản cáo bá cáo thiên hạ về nền độc lập thái bình của Đại Việt ta." },
      { icon: "landscape", text: "Đời sống ở Côn Sơn của Ngài thế nào?", answer: "Ở Côn Sơn, ta vui thú điền viên, lấy suối làm đàn, lấy đá làm thảm, sống thanh tịnh cùng tùng cúc, không vướng bận danh lợi chốn quan trường." }
    ],
    resources: [
      {
        categoryTitle: "Hình ảnh Tư liệu",
        items: [
          { title: "Chân dung Nguyễn Trãi", link: "https://drive.google.com/file/d/1EEpTa_Y6VGhHyikhF7_3CaDwqLR1_AiX/view?usp=sharing", type: "image", thumbnail: "https://drive.google.com/thumbnail?id=1EEpTa_Y6VGhHyikhF7_3CaDwqLR1_AiX&sz=w1000" },
          { title: "Bình Ngô đại cáo", link: "https://drive.google.com/file/d/19m6RQxMAlupmpCh2RPbMVx4MHZ_FzBkA/view?usp=sharing", type: "image", thumbnail: "https://drive.google.com/thumbnail?id=19m6RQxMAlupmpCh2RPbMVx4MHZ_FzBkA&sz=w1000" },
          { title: "Trong khởi nghĩa Lam Sơn", link: "https://drive.google.com/file/d/1Jr6iK-hVp9fZSC38NSDdJ-FSTckgDd6M/view?usp=sharing", type: "image", thumbnail: "https://drive.google.com/thumbnail?id=1Jr6iK-hVp9fZSC38NSDdJ-FSTckgDd6M&sz=w1000" },
          { title: "Quân trung từ mệnh tập", link: "https://drive.google.com/file/d/1qpVRMIqJuCMKT4EkchPkNVv8o1qKKPys/view?usp=sharing", type: "image", thumbnail: "https://drive.google.com/thumbnail?id=1qpVRMIqJuCMKT4EkchPkNVv8o1qKKPys&sz=w1000" },
          { title: "Văn bia Vĩnh Lăng", link: "https://drive.google.com/file/d/11SDKsGZxljBiM7yY6vdF2d1VF-K2bnSx/view?usp=sharing", type: "image", thumbnail: "https://drive.google.com/thumbnail?id=11SDKsGZxljBiM7yY6vdF2d1VF-K2bnSx&sz=w1000" },
          { title: "Dư địa chí", link: "https://drive.google.com/file/d/1s7XhCX4TWYDrjTfcyd_0GLaQjdbfrZsa/view?usp=sharing", type: "image", thumbnail: "https://drive.google.com/thumbnail?id=1s7XhCX4TWYDrjTfcyd_0GLaQjdbfrZsa&sz=w1000" },
          { title: "Ức Trai thi tập", link: "https://drive.google.com/file/d/1c1sstUWKZINbTQh58KaAPm23gN_koRoX/view?usp=sharing", type: "image", thumbnail: "https://drive.google.com/thumbnail?id=1c1sstUWKZINbTQh58KaAPm23gN_koRoX&sz=w1000" },
          { title: "Đền thờ Thường Tín", link: "https://drive.google.com/file/d/1iQK8DqjDHgnuUk4Mcx0LpwUfsVGjTEY_/view?usp=sharing", type: "image", thumbnail: "https://drive.google.com/thumbnail?id=1iQK8DqjDHgnuUk4Mcx0LpwUfsVGjTEY_&sz=w1000" },
          { title: "Đền thờ Côn Sơn", link: "https://drive.google.com/file/d/1ZPAsfWHbjpW7B9ZGUZHlPrFg5UfY5Yhw/view?usp=sharing", type: "image", thumbnail: "https://drive.google.com/thumbnail?id=1ZPAsfWHbjpW7B9ZGUZHlPrFg5UfY5Yhw&sz=w1000" },
          { title: "Tượng Nguyễn Trãi", link: "https://drive.google.com/file/d/1pLieaRANYlFk2BUbbXdi8AzguA9DsmI0/view?usp=sharing", type: "image", thumbnail: "https://drive.google.com/thumbnail?id=1pLieaRANYlFk2BUbbXdi8AzguA9DsmI0&sz=w1000" }
        ]
      }
    ],
    learningModules: [
      {
        id: "s1",
        type: "text_media",
        title: "1. Bối cảnh thời đại",
        html: "<p>Nguyễn Trãi sống trong giai đoạn lịch sử nhiều biến động chính trị lớn của Đại Việt. Ông trải qua cuối triều Trần suy yếu, thời cải cách ngắn ngủi của Hồ Quý Ly, thời kỳ bị Nhà Minh đô hộ, và thời khởi nghĩa Lam Sơn. Sau đó là thời kỳ xây dựng nhà Lê sơ với nhiều biến động xã hội.</p>",
        media: { type: "video", url: "https://www.youtube.com/results?search_query=QU%C3%82N+MINH+X%C3%82M+L%C6%AF%E1%BB%A2C+N%C6%AF%E1%BB%9AC+TA" }
      },
      {
        id: "s2",
        type: "text_media",
        title: "2. Cuộc đời",
        html: "<p>Nguyễn Trãi quê ở Chi Ngại (Hải Dương) sau rời về Nhị Khê (Hà Nội). Thân sinh là Nguyễn Phi Khanh đỗ Thái học sinh dưới triều Hồ. Mẹ là Trần Thị Thái, dòng dõi quý tộc. Ông được thừa hưởng tấm lòng vì dân vì nước từ gia đình truyền thống đó.</p>",
        media: { type: "video", url: "https://www.youtube.com/results?search_query=Nguy%E1%BB%85n+Tr%C3%A3i+Full+%7C+Phim+Vi%E1%BB%87t+Nam+C%C5%A9+Hay+Nh%E1%BA%A5t" },
        task: "Vẽ sơ đồ tư duy tóm tắt về bối cảnh thời đại và cuộc đời",
        taskUrl: "https://aseanmotbian.my.canva.site/v-s-t-duy-v-nguy-n-tr-i"
      },
      {
        id: "s3",
        type: "text_media",
        title: "3. Sự nghiệp – hoạt động",
        html: "<p>1400: Làm quan nhà Hồ <br/>1407: Bị giặc Minh bắt giam lỏng<br/>1417: Tham gia khởi nghĩa, dâng Bình Ngô sách<br/>1428: Làm quan triều Lê<br/>1442: Án oan Lệ Chi Viên (tru di tam tộc)<br/>1464: Được giả oan</p>",
        media: { type: "image", src: "https://drive.google.com/thumbnail?id=1Jr6iK-hVp9fZSC38NSDdJ-FSTckgDd6M&sz=w1000", url: "https://drive.google.com/file/d/1Jr6iK-hVp9fZSC38NSDdJ-FSTckgDd6M/view?usp=sharing" },
        task: "Tóm tắt những sự kiện chính về cuộc đời Nguyễn Trãi trên timeline.",
        taskUrl: "https://aseanmotbian.my.canva.site/timeline-s-ki-n-cu-c-i-nguy-n-tr-i"
      },
      {
        id: "s4",
        type: "complex",
        title: "4. Đóng góp nổi bật",
        blocks: [
          {
            type: "text_media",
            title: "Nhà tham mưu chiến lược tài năng",
            html: "<p>Dâng lên Lê Lợi Bình Ngô sách lấy nhân nghĩa làm đầu. Đề cao chiến lược \"Tâm công\" - mưu đánh vào lòng người, không chiến mà thắng.</p>"
          },
          {
            type: "text_media",
            title: "Bản Tuyên ngôn độc lập thứ hai",
            html: "<p>Biên soạn Bình Ngô đại cáo, án thiên cổ hùng văn ca ngợi tinh thần đại nghĩa thắng hung tàn.</p>"
          },
          {
            type: "text_media",
            title: "Đóng góp Văn hóa - Lịch sử - Địa lý",
            html: "<p>Để lại kho tàng thư tịch quý: Quân trung từ mệnh tập, Ức Trai thi tập, Quốc âm thi tập, Dư địa chí... Ông đánh dấu bước phát triển rực rỡ của chữ Nôm.</p>"
          }
        ]
      },
      {
        id: "s5",
        type: "text_media",
        title: "5. Hoạt động Đóng góp",
        html: "<p>Tổng hợp những đóng góp đáng kinh ngạc của ông trên nhiều phương diện.</p>",
        task: "Xây dựng bài thuyết trình với chủ đề Đóng góp của Nguyễn Trãi.",
        taskUrl: "https://aseanmotbian.my.canva.site/thuy-t-tr-nh-ng-g-p-c-a-nguy-n-tr-i-trong-l-ch-s-vi-t-nam"
      },
      {
        id: "s6",
        type: "text_media",
        title: "6. Lịch sử vinh danh",
        html: "<p>Năm 1980, Nguyễn Trãi được UNESCO công nhận là danh nhân văn hóa thế giới và kỷ niệm 600 năm ngày sinh. Nhiều công trình, trường học lớn mang tên ông ra đời trên khắp cả nước.</p>",
        media: { type: "image", src: "https://drive.google.com/thumbnail?id=1v3qDwk42VVBzhk8b8TgIwqlUgLLHD-Gr&sz=w1000", url: "https://drive.google.com/file/d/1v3qDwk42VVBzhk8b8TgIwqlUgLLHD-Gr/view?usp=sharing" }
      },
      {
        id: "s7",
        type: "complex",
        title: "7. Đánh giá về nhân vật",
        blocks: [
          {
            type: "text_media",
            title: "Thủ tướng Phạm Văn Đồng",
            html: "<p>\"Nguyễn Trãi, người anh hùng của dân tộc, văn võ song toàn... thật là một con người vĩ đại về nhiều mặt.\"</p>"
          },
          {
            type: "text_media",
            title: "Vua Lê Thánh Tông",
            html: "<p>\"Ức Trai tâm thượng quang Khuê tảo\" (Nghĩa là: Ức Trai lòng rực rỡ như sao Khuê).</p>"
          },
          {
            type: "text_media",
            title: "Lê Quý Đôn",
            html: "<p>\"Người có công lao đứng đầu về việc giúp rập vua, thì ngàn năm cũng không thể mai một được.\"</p>"
          }
        ]
      },
      {
        id: "s8",
        type: "game",
        title: "8. Trò chơi Canva",
        html: "<p>Trò chơi trắc nghiệm: Khám Phá Di Sản Nguyễn Trãi</p>",
        taskUrl: "https://aseanmotbian.my.canva.site/timhieudanhnhannguyentrai"
      },
      {
        id: "s9",
        type: "quiz",
        title: "9. Trắc nghiệm đúng/sai",
        taskUrl: "https://aseanmotbian.my.canva.site/tr-ch-i-ng-sai-v-nguy-n-tr-i",
        questions: [
          { q: "Nguyễn Trãi được xem là nhà tư tưởng, nhà chính trị quân sự lỗi lạc thời trung đại.", a: "Đ" },
          { q: "Tư tưởng 'tâm công' chỉ có ý nghĩa trong khởi nghĩa Lam Sơn và không còn giá trị về sau.", a: "S" },
          { q: "Năm 2000, UNESCO đã vinh danh Nguyễn Trãi là danh nhân văn hóa thế giới.", a: "S" },
          { q: "Nguyễn Trãi mở rộng tư tưởng nhân nghĩa thành mối quan hệ máu thịt giữa nước và dân.", a: "Đ" }
        ]
      },
      {
        id: "s10",
        type: "integration",
        title: "10. Liên môn Lịch sử - Ngữ văn",
        subjects: [
          {
            name: "Lớp 10 Ngữ Văn",
            html: "<p>Người học tìm hiểu Thơ văn Nguyễn Trãi, những tác phẩm thấm nhuần tư tưởng nhân nghĩa, yêu nước.</p>",
            task: "Hãy hoàn thành sơ đồ timeline về cuộc đời và sự nghiệp văn chương của ông."
          },
          {
            name: "Lịch sử 5",
            html: "<p>Khởi nghĩa Lam Sơn (1418-1427). Nguyễn Trãi đóng vai trò trọng yếu trong việc thảo thư dụ hàng giặc, giúp quân dân ta toàn thắng.</p>",
            task: "Tại sao tư tưởng Tâm Công (đánh vào lòng người) lại giúp giảm bớt xương máu quân lính?"
          }
        ]
      }
    ]
  },
  {
    id: "le-huu-trac",
    name: "Lê Hữu Trác",
    sidebarIcon: "medical_services",
    title: "Hải Thượng Lãn Ông",
    quote: '"Đạo làm thuốc là một nhân thuật chuyên bảo vệ sinh mạng con người, phải lo cái lo của người, vui cái vui của người."',
    bioTitle: "Tiểu sử",
    bio: "Lê Hữu Trác (1724–1791), biệt hiệu Hải Thượng Lãn Ông, là một đại danh y, nhà văn hóa lớn của Việt Nam thế kỷ 18. Ông không chỉ có y thuật lỗi lạc mà còn đề cao y đức, coi trọng tính mạng con người trên hết. Di sản của ông đặt nền móng vô cùng vững chắc cho nền y học cổ truyền nước nhà.",
    lifespan: "1724 - 1791",
    hometown: "Liêu Xá, Yên Mỹ",
    image: "https://drive.google.com/thumbnail?id=1yW52CNguwAPSL-ls6FhmqefGh0TQYxdP&sz=w1000",
    imageCaptionTitle: "Bách khoa Y học",
    imageTitle: "Hải Thượng y tông tâm lĩnh",
    imageDesc: "Tác phẩm đông y đồ sộ nhất Việt Nam gồm 28 tập, 66 quyển.",
    achievements: [
      { title: "Hải Thượng y tông tâm lĩnh", desc: "Sáng tác bộ bách khoa toàn thư y học cổ truyền có giá trị lịch sử và thực tiễn to lớn." },
      { title: "Y huấn cách ngôn", desc: "Đúc kết 9 điều răn về Y đức cho những người hành nghề y, luôn yêu thương người bệnh." },
      { title: "Thượng kinh ký sự", desc: "Viết tập ký sự có giá trị văn học và mổ xẻ hiện trạng xã hội chân thật dưới thời Chúa Trịnh." }
    ],
    faqs: [
      "Ngài có thể chia sẻ về 9 điều răn y đức được không?",
      "Tại sao ngài lại xưng là Hải Thượng Lãn Ông?",
      "Cảm nghĩ của ông khi chữa bệnh ở phủ Chúa Trịnh?"
    ],
    chatAvatar: "https://drive.google.com/thumbnail?id=1yW52CNguwAPSL-ls6FhmqefGh0TQYxdP&sz=w1000",
    headerAvatar: "https://drive.google.com/thumbnail?id=1yW52CNguwAPSL-ls6FhmqefGh0TQYxdP&sz=w1000",
    chatRole: "Đại Y Tôn Lỗi Lạc",
    gemLink: "https://gemini.google.com/gem/1FQqSaFj7d5GPjCfeATDMM5dxmLuFSmKE?usp=sharing",
    initialAIChat: `
      <h3 class="font-headline text-lg text-primary mb-3">Nhân Thuật Bảo Vệ Sinh Mạng</h3>
      <div class="space-y-4 text-on-surface/90 text-[15px] leading-relaxed font-body">
        <p>Xin chào. Lão phu là Lê Hữu Trác. Cả đời lão phu chỉ mong mỏi mượn thảo dược, châm cứu mà giành lại sinh mạng cho những phận đời đau yếu.</p>
        <p>Đạo làm thuốc không phải để cầu vinh hoa, phú quý. Khi được vời vào kinh đô chữa bệnh cho thế tử, lão phu nhìn thấu chữ 'Danh' và chữ 'Lợi' như bầy chim trong lồng son, chỉ muốn gỡ bỏ hết để quay về cố hương vui với cỏ cây, khám bệnh cho dân nghèo.</p>
        <p>Người có bệnh cần lão phu, lão phu luôn sẵn lòng giảng giải. Bạn muốn hỏi về sức khỏe hay đạo nhà y?</p>
      </div>`,
    suggestedQuestions: [
      { icon: "favorite", text: "Ngài có thể chia sẻ về 9 điều răn y đức được không?", answer: "Chín điều răn y đức (Y huấn cách ngôn) của ta cốt yếu dạy người thầy thuốc phải biết xem nỗi đau của người bệnh như nỗi đau của chính mình, không phân biệt sang hèn, không mưu cầu danh lợi. Phải giữ tâm trong sáng, không ngừng học hỏi và tuyệt đối không được vì món lợi nhỏ rớt rơi mà bỏ lơ mạng sống con người." },
      { icon: "person", text: "Tại sao ngài lại xưng là Hải Thượng Lãn Ông?", answer: "Hải Thượng là ghép từ chữ đầu của quê cha (Hải Dương) và quê mẹ (Bầu Thượng). Còn Lãn Ông là 'ông già lười', ý nói ta lười với việc mưu cầu công danh phú quý, lười bon chen chốn quan trường để dành trọn tâm huyết cho đạo làm thuốc chữa bệnh cứu người." },
      { icon: "nature", text: "Cảm nghĩ của ông khi chữa bệnh ở phủ Chúa Trịnh?", answer: "Vào phủ Chúa, chứng kiến cảnh phú quý phong lưu bậc nhất thiên hạ nhưng thế tử lại ốm yếu ủ dột vì ăn uống quá sức chịu đựng, quanh năm không thấy khí trời. Trái tim lão phu vô cùng chán ghét vòng danh lợi ấy, chỉ một mực muốn sớm chữa khỏi bệnh để chèo thuyền về quê hương vui thú điền viên." },
      { icon: "favorite", text: "Điều răn y đức quan trọng nhất?", answer: "Quan trọng nhất là đạo 'Y thuật phải đi đôi với Y đức'. Thứ nhất: phải lo cái lo của người, vui cái vui của người bệnh. Không màng danh lợi, không phân biệt giàu nghèo, cốt cứu mạng người làm trọng." },
      { icon: "nature", text: "Kể về chuyến đi Thượng kinh ký sự?", answer: "Năm 1782, lão phu nhận chiếu chỉ ra Thăng Long chữa bệnh cho thế tử Trịnh Cán. Xa nhà, lão phu chứng kiến cảnh xa hoa nơi phủ chúa nhưng lòng chỉ mong mỏi về quê hương tiếp tục hành nghề y." },
      { icon: "spa", text: "Lời khuyên sức khỏe theo y học cổ truyền?", answer: "Phải thuận theo âm dương, điều độ ăn uống, giữ tinh thần thanh thản. Mùa đông phải giữ ấm, mùa hè không để mồ hôi đầm đìa, thuận theo tự nhiên thì bách bệnh tiêu tan." }
    ],
    resources: [
      {
        categoryTitle: "Hình ảnh tư liệu",
        items: [
          {
            title: "Ảnh chân dung Lê Hữu Trác",
            link: "https://drive.google.com/file/d/1yW52CNguwAPSL-ls6FhmqefGh0TQYxdP/view?usp=drive_link",
            thumbnail: "https://drive.google.com/thumbnail?id=1yW52CNguwAPSL-ls6FhmqefGh0TQYxdP&sz=w1000",
            type: "image"
          },
          {
            title: "Cuốn Hải thượng y tông tâm lĩnh",
            desc: "Bộ bách khoa toàn thư y học cổ truyền có giá trị lịch sử và thực tiễn to lớn",
            link: "https://drive.google.com/file/d/1ec51mt_WQ4BO-ZxpAFOQzmZUddsCgt2Z/view?usp=drive_link",
            thumbnail: "https://drive.google.com/thumbnail?id=1ec51mt_WQ4BO-ZxpAFOQzmZUddsCgt2Z&sz=w1000",
            type: "image"
          },
          {
            title: "Cuốn Thượng kinh ký sự",
            desc: "Tác phẩm ghi chép chuyến đi chữa bệnh ở kinh thành của Lê Hữu Trác",
            link: "https://drive.google.com/file/d/1RExevuG5-0-YyiVMjRfTXTaJwTVERCe-/view?usp=drive_link",
            thumbnail: "https://drive.google.com/thumbnail?id=1RExevuG5-0-YyiVMjRfTXTaJwTVERCe-&sz=w1000",
            type: "image"
          },
          {
            title: "Tượng đài Lê Hữu Trác",
            desc: "Tượng đài vinh danh Hải Thượng Lãn Ông Lê Hữu Trác tại khu di tích",
            link: "https://drive.google.com/file/d/1h7ttHDG71SDYNyCgF2uYXbbOW3RtAp9f/view?usp=drive_link",
            thumbnail: "https://drive.google.com/thumbnail?id=1h7ttHDG71SDYNyCgF2uYXbbOW3RtAp9f&sz=w1000",
            type: "image"
          },
          {
            title: "Lễ hội Hải Thượng Lãn Ông",
            desc: "Lễ hội truyền thống tưởng nhớ ngày mất của ông tại Hương Sơn",
            link: "https://drive.google.com/file/d/13gSeK0gCAH91aKNJ0wpCIVvPq3VGoEAX/view?usp=drive_link",
            thumbnail: "https://drive.google.com/thumbnail?id=13gSeK0gCAH91aKNJ0wpCIVvPq3VGoEAX&sz=w1000",
            type: "image"
          }
        ]
      }
    ],
    learningModules: [
      {
        id: "s1",
        type: "text_media",
        title: "1. Bối cảnh thời đại",
        html: "<p>Lê Hữu Trác sống vào thế kỉ XVIII, giai đoạn xã hội phong kiến Việt Nam khủng hoảng trầm trọng dưới triều vua Lê – chúa Trịnh. Đây là thời kì suy tàn của nhà Hậu Lê, quyền lực thực tế nằm trong tay chúa Trịnh, chính sự thối nát, quan lại tham nhũng, kỷ cương lỏng lẻo. Các cuộc khởi nghĩa nông dân diễn ra liên miên để chống lại sự áp bức; nhân dân lâm vào cảnh đói khổ, bệnh tật hoành hành.</p>",
        media: { type: "video", url: "https://www.youtube.com/results?search_query=X%C3%A3+h%E1%BB%99i+Vi%E1%BB%87t+Nam+th%E1%BA%BF+k%E1%BB%B7+XVIII" }
      },
      {
        id: "s2",
        type: "text_media",
        title: "2. Cuộc đời",
        html: "<p>Lê Hữu Trác hiệu là Hải Thượng Lãn Ông, sinh ra tại thôn Văn Xá, làng Liêu Xá, huyện Đường Hào, phủ Thượng Hồng, tỉnh Hải Dương (nay thuộc xã Hoàng Hữu Nam, huyện Yên Mỹ, tỉnh Hải Dương). Tuy nhiên ông sống nhiều ở quê mẹ xứ Bầu Thượng, xã Tĩnh Diệm, huyện Hương Sơn, tỉnh Hà Tĩnh (nay là xã Sơn Quang, huyện Hương Sơn). Ông là con thứ bảy của Lê Hữu Mưu và bà Bùi Thị Thưởng. Dòng họ của ông có truyền thống khoa bảng, năm Kỷ Mùi (1739) Lê Hữu Trác 20 tuổi thì cha qua đời, ông rời kinh thành về nhà, vừa trông nom gia đình, vừa chăm chỉ đèn sách, thi vào tam trường, sau đó không thi nữa.</p><p class='mt-3'><strong>Hải Thượng Lãn Ông:</strong> Hải Thượng là hai chữ đầu của quê cha (Hải Dương) và quê mẹ (Bầu Thượng); Lãn ông nghĩa là “ông lười” ngụ ý lười biếng với danh lợi.</p>",
        media: { type: "image", src: "https://drive.google.com/thumbnail?id=1yW52CNguwAPSL-ls6FhmqefGh0TQYxdP&sz=w1000", url: "https://drive.google.com/file/d/1yW52CNguwAPSL-ls6FhmqefGh0TQYxdP/view?usp=drive_link" },
        task: "Tóm tắt những hoạt động tiêu biểu trong cuộc đời của Lê Hữu Trác đối với nền y học nước nhà.",
        taskUrl: "https://aseanmotbian.my.canva.site/hoatdongcuocdoilehuutrac"
      },
      {
        id: "s3",
        type: "text_media",
        title: "3. Sự nghiệp – hoạt động",
        html: "<p>Khoảng những năm 1740–1744, ông theo đuổi con đường học tập Nho học để thi cử tiến thân. Tuy nhiên, do hoàn cảnh đất nước và biến cố gia đình, ông không tiếp tục con đường thi cử lâu dài. Năm 1744, ông tham gia quân đội một thời gian và chứng kiến những khó khăn của nhân dân. Sau khi anh trai qua đời vì bệnh tật, ông nhận ra sự hạn chế của y thuật thời bấy giờ và bắt đầu suy nghĩ học nghề y cứu người.</p><p class='mt-3'>Từ 1746, ông rời binh nghiệp về quê mẹ Hương Sơn (Hà Tĩnh) chuyên tâm học thuốc, đọc sách cổ truyền, sưu tầm các phương pháp chữa bệnh dân gian. Trong giai đoạn 1760–1780, ông trở thành thầy thuốc nổi tiếng, bắt đầu biên soạn bộ sách y học đồ sộ Hải Thượng y tông tâm lĩnh.</p><p class='mt-3'>Năm 1782, ông được triệu ra kinh đô Thăng Long chữa bệnh cho thế tử Trịnh Cán và ghi chép lại trong tập Thượng kinh ký sự. Cuối đời, ông trở về Hương Sơn viết sách, hoàn thiện bộ Tâm lĩnh và đào tạo học trò đến khi mất năm 1791.</p>",
        media: { type: "image", src: "https://drive.google.com/thumbnail?id=1RExevuG5-0-YyiVMjRfTXTaJwTVERCe-&sz=w1000", url: "https://drive.google.com/file/d/1RExevuG5-0-YyiVMjRfTXTaJwTVERCe-/view?usp=drive_link" },
        task: "Tóm tắt những sự kiện chính liên quan đến cuộc đời danh nhân Lê Hữu Trác thể hiện trên timeline.",
        taskUrl: "https://aseanmotbian.my.canva.site/timelinelehuutrac"
      },
      {
        id: "s4",
        type: "complex",
        title: "4. Đóng góp nổi bật danh nhân",
        blocks: [
          {
            type: "text_media",
            title: "Bộ sách Hải Thượng y tông tâm lĩnh",
            html: "<p>Bộ sách đồ sộ gồm 28 tập, 66 quyển bao gồm đủ các mặt y học: y đức, y lý, y thuật, dược, di dưỡng. Đây là kho tàng kinh nghiệm vô giá cho y học cổ truyền nước nhà, chứa đựng các bài học về lý tưởng, tình yêu nghề và y đức trong sáng.</p>",
            media: { type: "image", src: "https://drive.google.com/thumbnail?id=1ec51mt_WQ4BO-ZxpAFOQzmZUddsCgt2Z&sz=w1000", url: "https://drive.google.com/file/d/1ec51mt_WQ4BO-ZxpAFOQzmZUddsCgt2Z/view?usp=drive_link" }
          },
          {
            type: "text_media",
            title: "Tác phẩm Thượng kinh ký sự",
            html: "<p>Viết năm 1783, ghi lại tỉ mỉ chuyến đi ra kinh đô Thăng Long chữa bệnh. Tác phẩm là áng văn học ký sự quý giá, mô tả chân thực đời sống trong phủ chúa và xã hội phong kiến thời Lê - Trịnh.</p>",
            media: { type: "image", src: "https://drive.google.com/thumbnail?id=1RExevuG5-0-YyiVMjRfTXTaJwTVERCe-&sz=w1000", url: "https://drive.google.com/file/d/1RExevuG5-0-YyiVMjRfTXTaJwTVERCe-/view?usp=drive_link" }
          },
          {
            type: "table_task",
            task: "Tìm hiểu các tác phẩm nổi tiếng khác của Lê Hữu Trác.",
            taskUrl: "https://aseanmotbian.my.canva.site/timhieudonggoplehuutrac",
            headers: ["Tên tác phẩm", "Thể loại", "Nội dung chính"],
            rows: [
              ["Lĩnh Nam bản thảo", "Y học / Dược học", "Ghi chép về các loại dược liệu Nam dược"],
              ["Vệ sinh yếu quyết", "Y học dự phòng", "Các phương pháp phòng bệnh, giữ gìn sức khỏe"],
              ["Nữ công thắng lãm", "Sách hướng dẫn", "Kiến thức về nữ công gia chánh cho phụ nữ"]
            ]
          }
        ]
      },
      {
        id: "s5",
        type: "text_media",
        title: "5. Lịch sử vinh danh",
        html: "<p>Lê Hữu Trác được tôn vinh là ông tổ của ngành y học cổ truyền Việt Nam. Năm 2023, Đại hội đồng UNESCO lần thứ 42 đã thông qua Nghị quyết kỷ niệm 300 năm ngày sinh của ông. Tối ngày 27/12/2024, lễ kỷ niệm trang trọng được tổ chức tại Hà Tĩnh đón bằng vinh danh của UNESCO và xếp hạng di tích quốc gia đặc biệt.</p>",
        media: { type: "image", src: "https://drive.google.com/thumbnail?id=1h7ttHDG71SDYNyCgF2uYXbbOW3RtAp9f&sz=w1000", url: "https://drive.google.com/file/d/1h7ttHDG71SDYNyCgF2uYXbbOW3RtAp9f/view?usp=drive_link" }
      },
      {
        id: "s6",
        type: "complex",
        title: "6. Đánh giá về danh nhân",
        blocks: [
          {
            type: "text_media",
            title: "Cố Giáo sư Hồ Đắc Di",
            html: "<p>\"Hải Thượng Lãn Ông là một bậc thiên tài kiệt xuất của nền y học Việt Nam.\"</p>"
          },
          {
            type: "text_media",
            title: "PGS. TS. Nguyễn Thế Thịnh",
            html: "<p>\"Lê Hữu Trác là người đặt nền móng cho y học dự phòng và y tế công cộng tại Việt Nam...\"</p>"
          },
          {
            type: "text_media",
            title: "Sử gia Phan Huy Chú",
            html: "<p>\"Ông là người học vấn uyên thâm, đức độ cao dày... thật là bậc ẩn sĩ cao khiết.\"</p>"
          },
          {
            type: "text_media",
            title: "Đại diện UNESCO",
            html: "<p>\"Những giá trị về đạo đức nghề nghiệp và tinh thần học tập suốt đời của ông có ý nghĩa lan tỏa trên phạm vi toàn cầu.\"</p>"
          }
        ]
      },
      {
        id: "s7",
        type: "text_media",
        title: "7. Di sản để lại",
        html: "<p>Quần thể khu di tích Hải Thượng Lãn Ông tại huyện Hương Sơn, Hà Tĩnh gồm nhà thờ, chùa Tượng Sơn, phần mộ và tượng đài. Lễ hội Hải Thượng Lãn Ông vào ngày rằm tháng Giêng được công nhận là di sản văn hóa phi vật thể cấp quốc gia năm 2015.</p>",
        media: { type: "image", src: "https://drive.google.com/thumbnail?id=13gSeK0gCAH91aKNJ0wpCIVvPq3VGoEAX&sz=w1000", url: "https://drive.google.com/file/d/13gSeK0gCAH91aKNJ0wpCIVvPq3VGoEAX/view?usp=drive_link" },
        task: "Đóng vai làm nhà hướng dẫn viên du lịch giới thiệu về những di sản gắn với danh nhân Lê Hữu Trác.",
        taskUrl: "https://aseanmotbian.my.canva.site/huongdanvienlehuutrac"
      },
      {
        id: "s8",
        type: "quiz",
        title: "8. Trắc nghiệm đúng/sai",
        taskUrl: "https://aseanmotbian.my.canva.site/tracnghiemdungsaiyhoc",
        questions: [
          { q: "Lê Hữu Trác chuyển sang nghề y do ảnh hưởng từ biến cố mất mát trong gia đình.", a: "Đ" },
          { q: "Hoạt động nghiên cứu y học của ông tách rời thực tiễn chữa bệnh cho nhân dân.", a: "S" },
          { q: "Tư liệu cho thấy mục đích chính của Lê Hữu Trác là làm quan trong triều đình.", a: "S" },
          { q: "Quan điểm của Lê Hữu Trác luôn nhấn mạnh vai trò cốt lõi của y đức.", a: "Đ" },
          { q: "Hải Thượng y tông tâm lĩnh chỉ đề cập đến phương pháp bào chế thuốc.", a: "S" },
          { q: "Tác phẩm Hải Thượng y tông tâm lĩnh có ảnh hưởng đối với nhiều thế hệ thầy thuốc sau này.", a: "Đ" },
          { q: "Theo tư liệu, đóng góp của Lê Hữu Trác chỉ giới hạn trong thời đại ông sống.", a: "S" },
          { q: "Tác phẩm Thượng kinh ký sự chỉ tập trung ghi chép các kiến thức y học cổ truyền.", a: "S" },
          { q: "Tác phẩm Thượng kinh ký sự cung cấp tư liệu quý giá về đời sống xã hội thời bấy giờ.", a: "Đ" }
        ]
      },
      {
        id: "s9",
        type: "integration",
        title: "9. Tích hợp liên môn",
        subjects: [
          {
            name: "Lớp 11 Lịch sử - Chuyên đề 3: Danh nhân trong lịch sử Việt Nam",
            html: "<p>Học sinh tìm hiểu về thân thế, sự nghiệp và đóng góp của Hải Thượng Lãn Ông Lê Hữu Trác đối với nền y học cổ truyền và văn hóa dân tộc thế kỷ XVIII.</p>",
            task: "Trình bày những nét chính về thân thế, sự nghiệp của Lê Hữu Trác. Đánh giá vai trò của ông đối với nền y học nước nhà."
          },
          {
            name: "Lớp 8 Sinh học - Chủ đề 7: Cơ thể người",
            html: "<p>Thông qua bộ sách Hải Thượng y tông tâm lĩnh, tìm hiểu các kiến thức về vệ sinh phòng bệnh, chế độ dinh dưỡng hợp lý để bảo vệ cơ thể và hệ tiêu hóa khỏe mạnh.</p>",
            task: "Trình bày các phương pháp bảo quản và chế biến thực phẩm gia đình em thường sử dụng. Trong đó, phương pháp nào an toàn và phương pháp nào có thể gây mất an toàn vệ sinh thực phẩm? Vì sao?"
          }
        ]
      }
    ]
  },
  {
    id: "nguyen-du",
    name: "Nguyễn Du",
    sidebarIcon: "menu_book",
    title: "đại thi hào Dân Tộc",
    quote: '"Chữ tâm kia mới bằng ba chữ tài."',
    bioTitle: "Tiểu sử",
    bio: "Nguyễn Du (1765–1820), tự Tố Như, là nhà thơ lớn nhất của văn học trung đại Việt Nam. Sống trong giai đoạn lịch sử đầy biến động, ông thấu hiểu sâu sắc nỗi thống khổ của nhân dân. Qua các tác phẩm của mình, đặc biệt là Truyện Kiều, ông đã đưa ngôn ngữ tiếng Việt (chữ Nôm) lên đỉnh cao nghệ thuật.",
    lifespan: "1765 - 1820",
    hometown: "Nghi Xuân, Hà Tĩnh",
    image: "https://drive.google.com/thumbnail?id=19LwP_dwBoL0hDWBninQFfTEJo4wU8mnR&sz=w1000",
    imageCaptionTitle: "Tác phẩm kiệt xuất",
    imageTitle: "Truyện Kiều",
    imageDesc: "Tuyệt tác gồm 3254 câu thơ lục bát khơi gợi lòng trắc ẩn của bao thế hệ.",
    achievements: [
      { title: "Truyện Kiều", desc: "Sáng tác kiệt tác Đoạn trường tân thanh - Đỉnh cao văn học chữ Nôm." },
      { title: "Ba tập thơ chữ Hán", desc: "Để lại Thanh Hiên thi tập, Nam trung tạp ngâm, Bắc hành tạp lục mang nặng triết lý nhân sinh." },
      { title: "Cách tân ngôn ngữ", desc: "Góp phần to lớn trong việc làm giàu và chuẩn hóa ngôn ngữ tiếng Việt dân tộc." }
    ],
    faqs: [
      "Tại sao cụ chọn hình tượng nàng Kiều để nói thay tiếng lòng nhân thế?",
      "Ngài nghĩ gì về chữ Tâm và chữ Tài?",
      "Truyện Kiều được sáng tác lấy cảm hứng từ đâu?"
    ],
    chatAvatar: "https://drive.google.com/thumbnail?id=19LwP_dwBoL0hDWBninQFfTEJo4wU8mnR&sz=w1000",
    headerAvatar: "https://drive.google.com/thumbnail?id=19LwP_dwBoL0hDWBninQFfTEJo4wU8mnR&sz=w1000",
    chatRole: "đại thi hào Văn Học",
    gemLink: "https://gemini.google.com/gem/1KvJP34yNqYLU81xnZ7SyxBZ3ACmvn3-q?usp=sharing",
    initialAIChat: `
      <h3 class="font-headline text-lg text-primary mb-3">Tiếng kêu đứt ruột của muôn kiếp người</h3>
      <div class="space-y-4 text-on-surface/90 text-[15px] leading-relaxed font-body">
        <p>Ta là Tố Như. Cuộc đời ta đã trải qua mười năm gió bụi, chứng kiến bao cảnh dâu bể đổi thay, thấu hiểu tận cùng cái gọi là "tài mệnh tương đố".</p>
        <p>Viết Đoạn trường tân thanh, chẳng phải để lại tiếng thơm cho mình, mà chính là những giọt lệ khóc thương cho thân phận người phụ nữ bọt bèo trong biển đời cuồng nộ. Ta tin rằng chữ "Tâm" bao giờ cũng nặng hơn chữ "Tài". Mọi tai ương suy cho cùng phần nhiều bắt nguồn từ cái tâm không yên, không sáng.</p>
        <p>Trò có thắc mắc gì về ý nghĩa thơ Nôm, hay nỗi niềm của đời ta không?</p>
      </div>`,
    suggestedQuestions: [
      { icon: "face_3", text: "Tại sao cụ chọn hình tượng nàng Kiều để nói thay tiếng lòng nhân thế?", answer: "Nàng Kiều hội tụ đủ Tài và Sắc, đáng lý phải được sống hạnh phúc trọn vẹn. Thế nhưng, trong cái xã hội phong kiến đồng tiền làm chủ đạo, sự chà đạp lên cái đẹp và tài năng lại càng thêm bi kịch. Ta chọn Kiều để nói thay tiếng khóc đứt ruột của bao số phận tài hoa bạc mệnh, thể hiện niềm thương cảm sâu sắc vô bờ cho 'những điều trông thấy mà đau đớn lòng'." },
      { icon: "favorite", text: "Ngài nghĩ gì về chữ Tâm và chữ Tài?", answer: "Tài năng bẩm sinh là một lẽ, nhưng cái gốc gác để con người đứng vững trước giông tố cuộc đời chính là chữ 'Tâm' (Thiện căn ở tại lòng ta / Chữ tâm kia mới bằng ba chữ tài). Người có tài mà không có tâm thì cũng dễ gieo ác nghiệp, còn có tâm ắt sẽ hành thiện cứu đời." },
      { icon: "menu_book", text: "Truyện Kiều được sáng tác lấy cảm hứng từ đâu?", answer: "Truyện Kiều (Đoạn trường tân thanh) được ta mượn cốt truyện từ một cuốn tiểu thuyết tài tử giai nhân của Trung Quốc là 'Kim Vân Kiều truyện' của Thanh Tâm Tài Nhân. Tuy nhiên, bằng cảm quan thời đại cùng thể thơ lục bát truyền thống, ta đã thổi vào đó linh hồn, ngôn ngữ và nỗi đau mang đậm chất Việt." },
      { icon: "import_contacts", text: "Thông điệp sau Truyện Kiều là gì?", answer: "Đó là tiếng kêu xé ruột về thân phận con người, đặc biệt là người phụ nữ trong xã hội phong kiến thối nát, đồng thời đề cao chữ 'Tâm': 'Chữ tâm kia mới bằng ba chữ tài'." },
      { icon: "favorite", text: "Tại sao Ngài đề cao chữ Tâm?", answer: "Tài năng có thể mang lại danh vọng, nhưng nếu thiếu thiện tâm, cái tài ấy dễ sinh ra tai họa. Tâm thiện là gốc rễ, giúp con người đứng vững trước sóng gió cuộc đời." },
      { icon: "timeline", text: "Mười năm gió bụi của Ngài ra sao?", answer: "Đó là mười năm phiêu bạt đất Bắc sau khi nhà Lê sụp đổ (1786-1796). Ta sống nay đây mai đó, chịu cảnh nghèo đói túng quẫn, nhưng chính nhờ thế ta mới thấu hiểu sâu sắc nỗi thống khổ của nhân dân." }
    ],
    resources: [
      {
        categoryTitle: "Hình ảnh tư liệu",
        items: [
          {
            title: "Tác phẩm Truyện Kiều",
            desc: "Kiệt tác văn học chữ Nôm Đoạn trường tân thanh",
            link: "https://drive.google.com/file/d/1BY-Oo2ZMlpjW4ugFQJksLkjE-hniV5mI/view?usp=drive_link",
            thumbnail: "https://drive.google.com/thumbnail?id=1BY-Oo2ZMlpjW4ugFQJksLkjE-hniV5mI&sz=w1000",
            type: "image"
          },
          {
            title: "Thơ chữ Hán Nguyễn Du",
            desc: "Tư liệu về các tập thơ chữ Hán của Nguyễn Du",
            link: "https://drive.google.com/file/d/1SYE8Vx0WhNqINYDESlS-k6S2XEbWOUoK/view?usp=drive_link",
            thumbnail: "https://drive.google.com/thumbnail?id=1SYE8Vx0WhNqINYDESlS-k6S2XEbWOUoK&sz=w1000",
            type: "image"
          },
          {
            title: "Khu lưu niệm đại thi hào Nguyễn Du",
            desc: "di tích quốc gia đặc biệt tại Tiên Điền, Nghi Xuân, Hà Tĩnh",
            link: "https://drive.google.com/file/d/1ofvRk23s44xwiT0-rq4W28Y8ROXY9fBh/view?usp=sharing",
            thumbnail: "https://drive.google.com/thumbnail?id=1ofvRk23s44xwiT0-rq4W28Y8ROXY9fBh&sz=w1000",
            type: "image"
          },
          {
            title: "Lăng mộ đại thi hào",
            desc: "Nơi yên nghỉ của Nguyễn Du tại quê nhà Hà Tĩnh",
            link: "https://drive.google.com/file/d/1Tiu7bY0RBUOV7AG3G1-fpvyzMTysTHHy/view?usp=sharing",
            thumbnail: "https://drive.google.com/thumbnail?id=1Tiu7bY0RBUOV7AG3G1-fpvyzMTysTHHy&sz=w1000",
            type: "image"
          },
          {
            title: "Mộc bản và bản dập",
            desc: "Ván khắc in thơ văn Nguyễn Du được lưu giữ",
            link: "https://drive.google.com/file/d/1WrUKET_JdDGSwDRTJDHiaFU709TFwDjn/view?usp=sharing",
            thumbnail: "https://drive.google.com/thumbnail?id=1WrUKET_JdDGSwDRTJDHiaFU709TFwDjn&sz=w1000",
            type: "image"
          },
          {
            title: "Hai bức đại tự",
            desc: "Hoành phi câu đối vinh danh dòng họ Nguyễn Tiên Điền",
            link: "https://drive.google.com/file/d/1ZA78sLo_VGqZPWY6R947d1EPwaRm_2Kx/view?usp=sharing",
            thumbnail: "https://drive.google.com/thumbnail?id=1ZA78sLo_VGqZPWY6R947d1EPwaRm_2Kx&sz=w1000",
            type: "image"
          },
          {
            title: "Đĩa mai hạc",
            desc: "Cổ vật đĩa sứ vẽ tích Mai Hạc ghi nhận thơ Nguyễn Du",
            link: "https://drive.google.com/file/d/1buOxN4hN-E7jpxh7Z3IbVaw7R7NRcezt/view?usp=sharing",
            thumbnail: "https://drive.google.com/thumbnail?id=1buOxN4hN-E7jpxh7Z3IbVaw7R7NRcezt&sz=w1000",
            type: "image"
          },
          {
            title: "Nghiên mực cổ",
            desc: "Nghiên mực cổ của Nguyễn Du được trưng bày tại khu lưu niệm",
            link: "https://drive.google.com/file/d/1RSixOlAXn0gBBvHRPnpxxIvAvVMQN--U/view?usp=sharing",
            thumbnail: "https://drive.google.com/thumbnail?id=1RSixOlAXn0gBBvHRPnpxxIvAvVMQN--U&sz=w1000",
            type: "image"
          }
        ]
      }
    ],
    learningModules: [
      {
        id: "s1",
        type: "text_media",
        title: "1. Bối cảnh thời đại",
        html: "<p>Cuối thế kỷ XVIII, triều đại Lê - Trịnh ở Đàng Ngoài và chúa Nguyễn ở Đàng Trong khủng hoảng trầm trọng. Phong trào Tây Sơn bùng nổ, đánh đổ các tập đoàn phong kiến Trịnh - Nguyễn và quét sạch quân xâm lược Xiêm, Thanh. Bối cảnh đầy bão táp ấy làm đảo lộn vị thế các dòng họ lớn.</p><p class='mt-3'>Gia đình Nguyễn Du từ đại quý tộc phong kiến bỗng chốc sa sút khi triều Lê sụp đổ. Bản thân ông phải chịu cảnh lưu lạc mười năm trong nghèo khó trước khi ra làm quan cho triều đại Nguyễn mới (1802).</p>",
        media: { type: "video", url: "https://www.youtube.com/results?search_query=Phong+tr%C3%A0o+T%C3%A2y+S%C6%A1n+v%C3%A0+cu%E1%BB%91i+th%E1%BA%BF+k%E1%BB%B7+XVIII" }
      },
      {
        id: "s2",
        type: "text_media",
        title: "2. Cuộc đời",
        html: "<p>Nguyễn Du (1765-1820), tên chữ là Tố Như, hiệu Thanh Hiên, sinh tại Thăng Long. Cha là Tham tụng (Tể tướng) Nguyễn Nghiễm quê ở làng Tiên Điền, Nghi Xuân, Hà Tĩnh. Dòng họ Nguyễn Tiên Điền có truyền thống khoa bảng vang danh cả nước. Mẹ ông là bà Trần Thị Tần, người Bắc Ninh có tài hát xướng dân ca nổi tiếng.</p><p class='mt-3'>Tài năng thiên bẩm kết hợp cùng cuộc đời chìm nổi, đi nhiều, thấu hiểu cảnh ngộ bá tánh đã trui rèn nên một nhân cách văn hóa vĩ đại của dân tộc. Ông là người yêu nước sắt son và có công đầu trong việc chuẩn hóa, nâng tầm ngôn ngữ tiếng Việt dân tộc.</p>",
        media: { type: "image", src: "https://drive.google.com/thumbnail?id=19LwP_dwBoL0hDWBninQFfTEJo4wU8mnR&sz=w1000", url: "https://drive.google.com/file/d/19LwP_dwBoL0hDWBninQFfTEJo4wU8mnR/view?usp=drive_link" },
        task: "Xây dựng thẻ hồ sơ thông tin về cuộc đời danh nhân Nguyễn Du.",
        taskUrl: "https://aseanmotbian.my.canva.site/hosodanhnhannguyendu"
      },
      {
        id: "s3",
        type: "text_media",
        title: "3. Sự nghiệp – hoạt động",
        html: "<p>Tóm tắt các mốc thời gian lớn:<br/>- 1765-1771: Sinh trưởng tại Thăng Long trong gia đình quyền quý.<br/>- 1783: Đỗ Tam trường, nhận chức quan võ nhỏ ở Thái Nguyên.<br/>- 1788-1797: Sống lưu lạc lánh đời ở quê vợ (Thái Bình) chịu \"mười năm gió bụi\".<br/>- 1798: Trở về Hà Tĩnh với người con trai thứ hai.<br/>- 1802-1804: Làm Tri huyện Phù Dung (Khoái Châu, Hưng Yên) rồi Tri phủ Thường Tín (Hà Tây).<br/>- 1813: Được thăng Cần Chánh điện học sĩ, cử làm Chánh sứ đi sứ Trung Quốc.<br/>- 1814-1820: Thăng Hữu Tham tri bộ Lễ. Mất năm 1820 tại Huế.</p>",
        media: { type: "image", src: "https://drive.google.com/thumbnail?id=1SYE8Vx0WhNqINYDESlS-k6S2XEbWOUoK&sz=w1000", url: "https://drive.google.com/file/d/1SYE8Vx0WhNqINYDESlS-k6S2XEbWOUoK/view?usp=drive_link" },
        task: "Tóm tắt những sự kiện chính liên quan đến cuộc đời danh nhân Nguyễn Du thể hiện trên timeline.",
        taskUrl: "https://aseanmotbian.my.canva.site/timelinenguyendu"
      },
      {
        id: "s4",
        type: "complex",
        title: "4. Đóng góp nổi bật danh nhân",
        blocks: [
          {
            type: "text_media",
            title: "Di sản thơ chữ Hán đồ sộ",
            html: "<p>Để lại 3 tập thơ gồm 250 bài: Thanh Hiên thi tập (78 bài), Nam trung tạp ngâm (40 bài) và Bắc hành tạp lục (132 bài). Thơ chữ Hán chứa đựng tâm sự u uất, trắc ẩn và những kiến giải sắc bén về cuộc đời.</p>",
            media: { type: "image", src: "https://drive.google.com/thumbnail?id=1SYE8Vx0WhNqINYDESlS-k6S2XEbWOUoK&sz=w1000", url: "https://drive.google.com/file/d/1SYE8Vx0WhNqINYDESlS-k6S2XEbWOUoK/view?usp=drive_link" }
          },
          {
            type: "text_media",
            title: "Tuyệt tác Truyện Kiều và thơ chữ Nôm",
            html: "<p>Truyện Kiều (Đoạn trường tân thanh) gồm 3254 câu lục bát là đỉnh cao chói lọi của văn học dân tộc. Ngoài ra ông còn viết Văn tế thập loại chúng sinh (184 câu song thất lục bát) chan chứa tinh thần nhân đạo sâu sắc, xót thương mọi kiếp người.</p>",
            media: { type: "image", src: "https://drive.google.com/thumbnail?id=1BY-Oo2ZMlpjW4ugFQJksLkjE-hniV5mI&sz=w1000", url: "https://drive.google.com/file/d/1BY-Oo2ZMlpjW4ugFQJksLkjE-hniV5mI/view?usp=drive_link" }
          },
          {
            type: "table_task",
            task: "Hãy hoàn thành bảng so sánh hai mảng sáng tác lớn của Nguyễn Du.",
            taskUrl: "https://aseanmotbian.my.canva.site/timhieutacphamnguyendu",
            headers: ["Bộ phận sáng tác", "Tác phẩm tiêu biểu", "Giá trị chính"],
            rows: [
              ["Thơ chữ Hán", "Thanh Hiên thi tập, Bắc hành tạp lục", "Phản ánh tâm sự cá nhân, chiêm nghiệm triết lý sâu sắc"],
              ["Thơ chữ Nôm", "Truyện Kiều, Văn tế thập loại chúng sinh", "Tinh thần nhân đạo, đưa tiếng Việt lên tầm cổ điển"]
            ]
          }
        ]
      },
      {
        id: "s5",
        type: "text_media",
        title: "5. Lịch sử vinh danh",
        html: "<p>Năm 1965, Hội đồng Hòa bình thế giới vinh danh kỷ niệm 200 năm sinh Nguyễn Du. Năm 2013, Đại hội đồng UNESCO chính thức vinh danh đại thi hào Nguyễn Du là danh nhân văn hóa thế giới và kỷ niệm 250 năm sinh vào năm 2015. Ông là thi hào Việt Nam đầu tiên đi vào lịch sử văn hóa nhân loại của UNESCO.</p>",
        media: { type: "image", src: "https://drive.google.com/thumbnail?id=1ofvRk23s44xwiT0-rq4W28Y8ROXY9fBh&sz=w1000", url: "https://drive.google.com/file/d/1ofvRk23s44xwiT0-rq4W28Y8ROXY9fBh/view?usp=sharing" }
      },
      {
        id: "s6",
        type: "complex",
        title: "6. Đánh giá về danh nhân",
        blocks: [
          {
            type: "text_media",
            title: "Nhà thơ Tố Hữu",
            html: "<p>\"Tiếng thơ ai động đất trời / Nghe như non nước vọng lời ngàn thu / Ngàn năm sau nhớ Nguyễn Du / Tiếng thương như tiếng mẹ ru những ngày\"</p>"
          },
          {
            type: "text_media",
            title: "Độc giả thế hệ mới",
            html: "<p>Đọc Truyện Kiều, nhìn về quá khứ, ta thêm trân trọng nền hòa bình dân chủ tự do ngày nay, tự hào vì tiếng Việt có một kiệt tác sánh vai cùng văn hóa thế giới.</p>"
          },
          {
            type: "text_media",
            title: "Giáo sư Đặng Thanh Lê",
            html: "<p>\"Truyện Kiều là một thành tựu đạt đến giá trị mẫu mực cổ điển. Kiệt tác văn học đã trở thành sự kiện văn hoá lớn thành một tổng thể giá trị văn hoá cộng đồng...\"</p>"
          },
          {
            type: "text_media",
            title: "Nhà nghiên cứu Đào Duy Anh",
            html: "<p>Nguyễn Du đã giữ cốt truyện của Trung Quốc nhưng sắp xếp và nâng tầm ngôn từ Việt thành một tác phẩm có cấu trúc chặt chẽ và gắn kết tinh tế vô song.</p>"
          }
        ]
      },
      {
        id: "s7",
        type: "text_media",
        title: "7. Di sản để lại",
        html: "<p>Khu lưu niệm đại thi hào Nguyễn Du tại thị trấn Tiên Điền, Nghi Xuân, Hà Tĩnh được xếp hạng di tích quốc gia đặc biệt năm 2012, diện tích 28.500 m². Nơi đây lưu giữ gần 2000 hiện vật quý hiếm chứng minh cuộc đời kiệt xuất của danh nhân.</p>",
        media: { type: "image", src: "https://drive.google.com/thumbnail?id=1Tiu7bY0RBUOV7AG3G1-fpvyzMTysTHHy&sz=w1000", url: "https://drive.google.com/file/d/1Tiu7bY0RBUOV7AG3G1-fpvyzMTysTHHy/view?usp=sharing" },
        task: "Đóng vai làm hướng dẫn viên du lịch giới thiệu về Khu di tích Nguyễn Du.",
        taskUrl: "https://aseanmotbian.my.canva.site/huongdanviennguyendu"
      },
      {
        id: "s8",
        type: "quiz",
        title: "8. Trắc nghiệm đúng/sai",
        taskUrl: "https://aseanmotbian.my.canva.site/tracnghiemdungsai",
        questions: [
          { q: "Nguyễn Du sinh ra và lớn lên tại quê gốc làng Tiên Điền, Hà Tĩnh.", a: "S" },
          { q: "Gia đình Nguyễn Du thuộc tầng lớp đại quý tộc, có cha từng giữ chức Tham tụng (Tể tướng) dưới triều Lê.", a: "Đ" },
          { q: "Cụm từ 'mười năm gió bụi' dùng để chỉ quãng thời gian Nguyễn Du được cử đi sứ nhà Thanh.", a: "S" },
          { q: "Truyện Kiều là tác phẩm chữ Nôm tiêu biểu. Nguyễn Du chỉ sáng tác văn học bằng chữ Nôm, không có tác phẩm chữ Hán.", a: "S" },
          { q: "Tư tưởng nhân đạo của Nguyễn Du chỉ tập trung trong các tác phẩm viết bằng chữ Nôm.", a: "S" },
          { q: "Truyện Kiều là bản cáo trạng đanh thép về một xã hội mà đồng tiền và quyền lực chà đạp công lý.", a: "Đ" },
          { q: "Trong tập Bắc hành tạp lục, Nguyễn Du thể hiện thái độ ca tụng và phục tùng tuyệt đối chế độ phong kiến phương Bắc.", a: "S" },
          { q: "Một trong những thành tựu nghệ thuật lớn nhất của Nguyễn Du là chuẩn hóa và nâng tầm thể thơ lục bát dân tộc.", a: "Đ" }
        ]
      },
      {
        id: "s9",
        type: "integration",
        title: "9. Tích hợp liên môn",
        subjects: [
          {
            name: "Lớp 9, 11 Ngữ văn - Thơ văn Nguyễn Du",
            html: "<p>Tìm hiểu các đoạn trích trong Truyện Kiều (như Kim - Kiều gặp gỡ) và bài thơ chữ Hán Đọc Tiểu Thanh kí để nhận định sâu sắc về nghệ thuật sử dụng ngôn từ, xây dựng nhân vật và tấm lòng nhân đạo vĩ đại của nhà thơ.</p>",
            task: "Nêu nhận xét của em về tấm lòng nhân đạo và nghệ thuật xây dựng nhân vật độc thoại nội tâm của Nguyễn Du."
          },
          {
            name: "Lớp 11 Lịch sử - Chuyên đề 3: Danh nhân trong lịch sử Việt Nam",
            html: "<p>Tìm hiểu về bối cảnh lịch sử đầy biến động cuối thế kỷ XVIII - đầu thế kỷ XIX ảnh hưởng đến con người, thân thế và sự nghiệp làm quan của Nguyễn Du qua các triều đại Lê - Trịnh, Tây Sơn và nhà Nguyễn.</p>",
            task: "Trình bày những nét chính về thân thế, sự nghiệp của Nguyễn Du. Đánh giá vai trò của Nguyễn Du đối với nền văn học nước nhà."
          }
        ]
      }
    ]
  },
  {
    id: "ho-xuan-huong",
    name: "Hồ Xuân Hương",
    sidebarIcon: "auto_stories",
    title: "Bà chúa thơ Nôm",
    quote: '"Ví đây đổi phận làm trai được / Thì sự anh hùng há bấy nhiêu."',
    bioTitle: "Tiểu sử",
    bio: "Hồ Xuân Hương (sống vào cuối thế kỷ 18 - đầu thế kỷ 19), được mệnh danh là 'Bà chúa thơ Nôm', là một trong những hiện tượng văn học độc đáo và xuất chúng nhất trong lịch sử văn học trung đại Việt Nam. Bằng ngòi bút tài hoa, sắc sảo và mang đậm chất trào phúng dân gian, bà đã mạnh mẽ xé toạc bức màn đạo đức giả của giới nho sĩ phong kiến đương thời. Thơ Hồ Xuân Hương không chỉ là tiếng cười mỉa mai, lên án những lề thói Nho giáo hà khắc mà còn là tiếng khóc xót xa, đồng cảm cho thân phận bọt bèo của người phụ nữ chịu kiếp đa thê lẽ mọn. Vượt lên trên bi kịch cá nhân, các tác phẩm của bà chói lọi tinh thần nhân văn sâu sắc, ngợi ca sức sống phồn thực mãnh liệt và kiên cường đòi hỏi quyền bình đẳng, tự do yêu đương cho phái đẹp. Những cống hiến phi thường ấy đã đưa bà trở thành Danh nhân Văn hóa Thế giới được UNESCO vinh danh.",
    lifespan: "1772 - 1822",
    hometown: "Quỳnh Lưu, Nghệ An",
    image: "https://drive.google.com/thumbnail?id=1AzvhHjcTsxkEDlMojYSiUV8IF4cWhG9Z&sz=w1000",
    avatar: "https://drive.google.com/thumbnail?id=1AzvhHjcTsxkEDlMojYSiUV8IF4cWhG9Z&sz=w1000",
    headerAvatar: "https://drive.google.com/thumbnail?id=1AzvhHjcTsxkEDlMojYSiUV8IF4cWhG9Z&sz=w1000",
    chatAvatar: "https://drive.google.com/thumbnail?id=1AzvhHjcTsxkEDlMojYSiUV8IF4cWhG9Z&sz=w1000",
    imagePosition: "object-top",
    imageCaptionTitle: "Đấu tranh vì phụ nữ",
    imageTitle: "Thơ Nôm Hồ Xuân Hương",
    imageDesc: "Lột trần đạo đức giả, đấu tranh cho nữ quyền và khát vọng sống.",
    achievements: [
      { title: "Cách tân thơ Đường", desc: "Việt hóa cao độ thể thơ Đường luật bằng ngôn ngữ bình dân, tạo ra lối đi riêng." },
      { title: "Tiếng nói nữ quyền", desc: "Bênh vực người phụ nữ, châm biếm chế độ nam quyền, mạnh mẽ nói lên khát vọng tự do." },
      { title: "Bà chúa thơ Nôm", desc: "Được mệnh danh là 'Bà chúa thơ Nôm' và được UNESCO vinh danh Danh nhân Văn hóa Thế giới năm 2021." }
    ],
    faqs: [
      "Bà muốn gửi gắm điều gì qua bài thơ 'Bánh trôi nước'?",
      "Bà phản kháng thế nào trước thói trọng nam khinh nữ?",
      "Tại sao thơ bà vừa tục lại vừa trong sáng?"
    ],
    posterImage: "https://drive.google.com/thumbnail?id=1ZDqOPNUZx0RGzz75gt_38pVVPgWrsh2b&sz=w1600",
    infographicImage: "https://drive.google.com/thumbnail?id=1ZDqOPNUZx0RGzz75gt_38pVVPgWrsh2b&sz=w1600",
    chatRole: "Bà chúa thơ Nôm",
    gemLink: "https://gemini.google.com/gem/1i7dppJR9xh7TbnzBp-s9BblbrUFl6Hd9?usp=sharing",
    initialAIChat: `
      <h3 class="font-headline text-lg text-primary mb-3">Tiếng Cười Trào Lộng & Khát Vọng Tự Do</h3>
      <div class="space-y-4 text-on-surface/90 text-[15px] leading-relaxed font-body">
        <p>Chào cưng! Chị là Xuân Hương đây. Đời ưu ái gọi chị là "Bà chúa thơ Nôm", âu cũng vì chị dám dùng chính thứ tiếng mẹ đẻ bình dân ấy để nói lên những điều mà bao kẻ ngậm miệng bưng bít không dám thốt ra. Sống trong cái xã hội lắm kẻ phong lưu nhưng mang cái đầu rỗng tuếch, chị đành dùng thơ mắng thẳng mặt chẳng nể nang một ai!</p>
        <p>Phụ nữ sinh ra cũng bằng da bằng thịt, cớ chi phải chịu kiếp đa thê lẽ mọn tận cùng cay đắng, thấm thía cảnh 'kẻ đắp chăn bông kẻ lạnh lùng'? Tiếng thơ của chị là tiếng cười của khao khát tự do mãnh liệt, đập tan mọi vỏ bọc đạo mạo giả dối của những bậc đấng nam nhi hẹp hòi. Đừng thấy chị hay viết bằng thơ đố thanh giảng tục mà vội chê khen, bởi ẩn dưới lớp từ ngữ xù xì ấy là tâm hồn người phụ nữ rắn rỏi vươn lên như tảng đá chênh vênh, chảy tràn sức sống như dòng suối trong vắt.</p>
        <p>Thơ chị vịn lấy cái tục để thanh cao hóa con người. Cưng muốn nghe chị giãi bày tâm sự hay giở bài thơ nào ra để đàm đạo không?</p>
      </div>`,
    suggestedQuestions: [
      { icon: "spa", text: "Bà muốn gửi gắm điều gì qua bài thơ 'Bánh trôi nước'?", answer: "Mượn hình ảnh chiếc bánh trôi nước bình dị, chị muốn nói lên thân phận bọt bèo, 'ba chìm bảy nổi' của người phụ nữ trong xã hội phong kiến xưa. Số phận của họ bị lệ thuộc, bị định đoạt bởi những luật lệ hà khắc, 'rắn nát mặc dầu tay kẻ nặn'. Nhưng vượt lên trên tất thảy những bất công và oan trái ấy, người phụ nữ vẫn giữ trọn vẹn vẻ đẹp tâm hồn, sự thủy chung và tấm lòng son sắt vô giá ('mà em vẫn giữ tấm lòng son'). Bài thơ không chỉ là tiếng than thân trách phận mà còn là khúc ca đầy kiêu hãnh tự hào về phẩm giá của phái đẹp." },
      { icon: "female", text: "Bà phản kháng thế nào trước thói trọng nam khinh nữ?", answer: "Trong một xã hội mang nặng tư tưởng Nho giáo khắc nghiệt, coi khinh nữ giới, chị không chọn cách im lặng cam chịu. Bằng ngòi bút trào phúng sắc như dao, chị vạch trần thói đạo mạo giả tạo của những kẻ tự xưng là nam nhi đại trượng phu nhưng thực chất lại nhỏ nhen, hủ lậu. Chị từng dõng dạc thốt lên 'Ví đây đổi phận làm trai được', mượn lời để giáng đòn mạnh mẽ vào tư tưởng cậy quyền làm đàn ông. Chị kịch liệt lên án kiếp lẽ mọn tăm tối đẫm nước mắt, đòi lại quyền cất tiếng nói, đòi sự công bằng và khẳng định đanh thép rằng trí tuệ, bản lĩnh của nữ giới chẳng hề thua kém bất kỳ đấng mày râu nào." },
      { icon: "chat", text: "Tại sao thơ bà vừa tục lại vừa trong sáng?", answer: "Nhiều người lúc mới đọc thơ chị lướt qua thì thấy 'tục', nhưng cái tục ấy chẳng phải là sự thô thiển bậy bạ. Đó là một 'vũ khí nghệ thuật' để lột bỏ bức màn che đậy sự đạo đức giả của giới Nho sĩ đồi bại đương thời. Xóa đi lớp vỏ ngôn từ xù xì kiểu 'đố thanh giảng tục', người ta sẽ lập tức thấy một tiếng cười trào lộng cay độc, mỉa mai bọn quan lại hư hỏng đội lốt thanh cao. Đồng thời, mượn cái ranh giới mỏng manh ấy, chị khéo léo bộc lộ trọn vẹn niềm khát vọng sống không ngừng nghỉ, ngợi ca vẻ đẹp phồn thực và sức sống trần tục rực rỡ của con người thoát khỏi những rào cản luân lý trói buộc nghẹt thở." },
      { icon: "favorite", text: "Niềm khao khát hạnh phúc tình yêu trong thơ bà được thể hiện ra sao?", answer: "Được người đời uyển xưng là 'Bà chúa thơ Nôm', tài sắc vĩ đại là thế, nhưng cuộc đời tư của chị lại chịu vô kể đắng cay đứt ruột, cả hai lần lên xe hoa đều cắn răng chịu kiếp sống bề lẽ, nhặt nhạnh tình cảm thừa thãi. Chùm thơ 'Tự tình' (I, II, III) chính là những giọt nước mắt vỡ òa nhức nhối chị gạt thầm trong đêm thanh vắng. Sự khao khát tình yêu đôi lứa rực cháy ấy không ngừng bị trêu đùa bởi tạo hóa, khiến ta cô đơn tột cùng rợn ngợp giữa không gian rộng lớn. Dù tuyệt vọng, nhưng thẳm sâu từng nét bút, tiếng lòng của chị mãi khát khao về một tình yêu chân thủy trọn vẹn, trọn đời." },
      { icon: "history_edu", text: "Vì sao hậu thế suy tôn bà là 'Bà chúa thơ Nôm'?", answer: "Danh xưng tráng lệ uy nghi mà người đời ưu ái ban tặng bao đời qua chẳng có gì khác ngoài khả năng chèo lái, tinh thông thứ ngôn ngữ tiếng Việt (chữ Nôm) đạt đến sự tinh diệu ngút trời chưa ai sánh kịp. Chị đã nhào nặn vô số phương ngữ, ca dao tục ngữ dân gian hòa cùng thể thơ Đường luật bác học gọt giũa và nắn nót tột đỉnh thành những vần điệu súc tích kiêu kì mà vẫn rạo rực ngồn ngộn hơi thở muôn đời. Bằng những nhịp điệu sinh động và hình ảnh lả lướt, chị đẩy lùi lối thơ rập khuôn, đài các ngâm vịnh. Chị đã tạc nên một hiện tượng thi ca Nôm truyền kỳ bất diệt." },
      { icon: "auto_stories", text: "Thông điệp lớn nhất mà bà gửi lại thế hệ mai sau?", answer: "Xuyên suốt gia tài hàng chục thi phẩm hiếm hoi không bị tàn lấp theo thời gian, thông điệp lấp lánh chói lọi nhất mà chị truyền đạt lại cho rường cột mai sau, không gì khác, là sức vươn lên kiêu kỳ của tự do, của ý chí trào phúng phản kháng khốc liệt mà sảng khoái với những bạo tàn, bất công của lễ giáo cường quyền. Chị tha thiết muốn muôn lớp phụ nữ sau nầy luôn bảo vệ tư thế ngẩng cao đầu hãnh diện về trọn vẹn bản thể cốt cách của chính mình, dám dấn thân yêu đương, dám khát vọng, và dũng cảm đè nát mọi rào cấm tối tăm phong kiến. Đấy là áng đạo ca sáng ngời đòi lại trọn vẹn quyền làm Người mạnh mẽ nhất." }
    ],
    resources: [
      {
        categoryTitle: "Hình ảnh Tư liệu",
        items: [
          {
            title: "Infographic Về Danh Nhân",
            link: "https://drive.google.com/file/d/1ZDqOPNUZx0RGzz75gt_38pVVPgWrsh2b/view?usp=drive_link",
            type: "image",
            thumbnail: "https://drive.google.com/thumbnail?id=1ZDqOPNUZx0RGzz75gt_38pVVPgWrsh2b&sz=w1000"
          },
          {
            title: "Chân dung",
            link: "https://drive.google.com/file/d/1AzvhHjcTsxkEDlMojYSiUV8IF4cWhG9Z/view?usp=drive_link",
            type: "image",
            thumbnail: "https://drive.google.com/thumbnail?id=1AzvhHjcTsxkEDlMojYSiUV8IF4cWhG9Z&sz=w1000"
          }
        ]
      }
    ],
    learningModules: [
      {
        id: "s1",
        type: "text_media",
        title: "1. Bối cảnh thời đại",
        html: "<p>Hồ Xuân Hương sống vào giai đoạn cuối thế kỉ XVIII – đầu thế kỉ XIX, một thời kỳ đầy biến động trong lịch sử Việt Nam. Phong trào Tây Sơn (1771 – 1789) bùng nổ, lật đổ các chính quyền chúa Nguyễn, vua Lê – chúa Trịnh. Đến đầu thế kỷ XIX, vương triều Tây Sơn bị lật đổ bởi vương triều Nguyễn. Bối cảnh đầy biến động và bất công trong xã hội phong kiến đã ảnh hưởng sâu sắc đến tư tưởng của bà, khiến thơ bà mang tính trào phúng và khát vọng tự do, bảo vệ giá trị người phụ nữ.</p>",
        media: { type: "video", url: "https://youtu.be/ELAD2y0wXCI?si=qKA0V7ZSZJUMomRa" }
      },
      {
        id: "s2",
        type: "text_media",
        title: "2. Cuộc đời",
        html: "<p>Hồ Xuân Hương (1772 – 1822), tên thật là Hồ Phi Mai (hoa mai bay trên hồ). Quê tại Quỳnh Đôi, Quỳnh Lưu, Nghệ An. Năm 13 tuổi, cha mất, bà theo mẹ về Thọ Xương, Thăng Long sinh sống. Hồ Xuân Hương là nữ sĩ có ngoại hình xinh đẹp, cá tính mạnh mẽ. Tuy nhiên, tình duyên của bà gặp nhiều trắc trở, trải qua hai đời chồng và đều mang danh vợ lẽ.</p>",
        media: { type: "video", url: "https://youtu.be/JOP9TidyKAg?si=fyq-fBHGrT2c8w6J" },
        task: "Khai thác đoạn tư liệu sau đây và vẽ sơ đồ tư duy tóm tắt về bối cảnh thời đại và cuộc đời của Hồ Xuân Hương",
        taskUrl: "https://aseanmotbian.my.canva.site/sodotuduyhoxuanhuong"
      },
      {
        id: "s3",
        type: "complex",
        title: "3. Sự nghiệp sáng tác",
        blocks: [
          {
            type: "text_media",
            html: "<p>Hồ Xuân Hương là một trong những thi sĩ mang tầm vóc quốc tế của Việt Nam. Thơ của bà vượt thời đại, không chỉ mang giá trị văn chương xuất chúng mà còn đi tiên phong trong việc lồng ghép các tư tưởng hiện đại, được giới chuyên môn nghiên cứu sâu rộng qua nhiều góc độ: Nữ quyền luận, Xã hội học, Phân tâm học...</p>",
            media: { type: "image", src: "https://drive.google.com/thumbnail?id=152cyWUGj6oFhtg_MqHuHq-f4wUE2vPvc&sz=w1000", url: "https://drive.google.com/file/d/152cyWUGj6oFhtg_MqHuHq-f4wUE2vPvc/view" }
          },
          {
            type: "text_media",
            title: "Tập thơ Lưu hương ký",
            html: "<p>Phát hành năm 1964, gồm 24 bài chữ Hán và 26 bài chữ Nôm. Trích lược một số bài nổi bật như: Xuân đình lan điệu, Bà Lang Khóc Chồng, Vịnh cái quạt, Bánh Trôi Nước...</p>",
            media: { type: "image", src: "https://drive.google.com/thumbnail?id=19Ne74WtyNGwefXO4qZWeFi3ypjzznYyQ&sz=w1000", url: "https://drive.google.com/file/d/19Ne74WtyNGwefXO4qZWeFi3ypjzznYyQ/view" }
          },
          {
            type: "text_media",
            title: "Ngôn ngữ thơ đặc sắc",
            html: "<p>Ngôn ngữ thơ với cách xưng hô độc đáo đầy ấn tượng, mang hơi hướng thông tục trong lời ăn tiếng nói hàng ngày. Ví dụ: 'Khéo khéo đi đâu lũ ngẩn ngơ / Lại đây cho chị dạy làm thơ'</p>",
            media: { type: "image", src: "https://drive.google.com/thumbnail?id=1qDauFfmHcrXG3I9Xm3P63Mi_w6fY7qkz&sz=w1000", url: "https://drive.google.com/file/d/1qDauFfmHcrXG3I9Xm3P63Mi_w6fY7qkz/view" }
          }
        ]
      },
      {
        id: "s4",
        type: "text_media",
        title: "4. Sự nghiệp – hoạt động",
        html: "<p><strong>Mở quán Cổ Nguyệt Đường:</strong> Sinh thời, bà từng dựng một ngôi nhà nhỏ ven Hồ Tây lấy tên Cổ Nguyệt Đường làm nơi dạy học và đàm đạo văn chương. Nơi đây nhanh chóng trở thành chốn hội tụ thi phú của nhiều văn nhân, tài tử đương thời (viết chữ Cổ và Nguyệt ghép lại thành chữ Hồ - họ của bà).</p><p class='mt-3'><strong>Giao du và xướng họa:</strong> Với tâm hồn phóng khoáng, bà đi du ngoạn rất nhiều danh lam thắng cảnh miền Bắc (Đèo Ba Dội, Động Hương Tích, Kẽm Trống...). Bà từng giao du, xướng họa thi ca với hàng loạt danh sĩ nổi tiếng như đại thi hào Nguyễn Du hay Chiêu Hổ.</p><p class='mt-3'><strong>Khẳng định dấu ấn cá nhân:</strong> Toàn bộ sự nghiệp của bà, từ những vần thơ đố thanh giảng tục đến những tác phẩm trong Lưu Hương Ký, không chỉ làm phong phú kho tàng chữ Nôm dân tộc mà còn là những bản án đanh thép, dùng sức mạnh của ngòi bút để tố cáo sự đạo đức giả của Nho giáo phong kiến.</p>",
        media: { type: "image", src: "https://drive.google.com/thumbnail?id=1CGC54spCNe1qCZn06WunPQI_yGsld_0H&sz=w1000", url: "https://drive.google.com/file/d/1CGC54spCNe1qCZn06WunPQI_yGsld_0H/view?usp=drive_link" },
        task: "Tham gia thực hành và tìm hiểu trên Canva.",
        taskUrl: "https://aseanmotbian.my.canva.site/timhieucuocdoihoxuanhuong"
      },
      {
        id: "s5",
        type: "complex",
        title: "5. Đóng góp nổi bật",
        blocks: [
          {
            type: "text_media",
            title: "Đóng góp cho nữ quyền và bình đẳng",
            html: "<p>Hồ Xuân Hương khẳng định vị thế và giá trị của người phụ nữ trong xã hội phong kiến. Thơ bà phá vỡ những khuôn mẫu Nho giáo, thể hiện khát vọng sống, khát vọng tình yêu và quyền được tôn trọng của người phụ nữ.</p>",
            media: { type: "image", src: "https://drive.google.com/thumbnail?id=1SveMvTe26U7hFu7x8tYp59v5KYzKXX4j&sz=w1000", url: "https://drive.google.com/file/d/1SveMvTe26U7hFu7x8tYp59v5KYzKXX4j/view" }
          },
          {
            type: "text_media",
            title: "Hệ giá trị tinh thần tiến bộ",
            html: "<p>Bà thể hiện rõ thái độ phê phán những yếu tố xã hội kìm hãm con người, có giọng điệu trào phúng sắc bén nhằm châm biếm thói giả dối, sự đạo đức giả của nho sĩ và lễ giáo khắt khe.</p>",
            media: { type: "image", src: "https://drive.google.com/thumbnail?id=1b9VF7PumEfHgOiCLOaldVfDy0DBelep5&sz=w1000", url: "https://drive.google.com/file/d/1b9VF7PumEfHgOiCLOaldVfDy0DBelep5/view" }
          },
          {
            type: "text_media",
            title: "Sức sống và sự lan tỏa",
            html: "<p>Thơ của bà được dịch ra nhiều ngôn ngữ (Anh, Pháp, Nga, Hàn, Nhật…) và được xem là hiện tượng độc đáo của văn học châu Á, làm phong phú văn học Việt Nam và nhân loại.</p>",
            media: { type: "image", src: "https://drive.google.com/thumbnail?id=1GGJa-1aJeIGnEHrFvcRCxcRcCHHCJx33&sz=w1000", url: "https://drive.google.com/file/d/1GGJa-1aJeIGnEHrFvcRCxcRcCHHCJx33/view" }
          }
        ]
      },
      {
        id: "s6",
        type: "text_media",
        title: "6. Hoạt động Đóng góp",
        html: "<p>Thiết kế Inforgraphic về Hồ Xuân Hương theo các gợi ý: bối cảnh thời đại, cuộc đời và sự nghiệp, đóng góp nổi bật.</p>",
        task: "Thực hành thiết kế trên Canva",
        taskUrl: "https://aseanmotbian.my.canva.site/thi-t-k-infographic-h-xu-n-h-ng-tr-n-canva"
      },
      {
        id: "s7",
        type: "text_media",
        title: "7. Lịch sử vinh danh",
        html: "<p>Thời Nguyễn, bà được tôn xưng là “Bà chúa thơ Nôm”. Trên bình diện quốc tế, tập <i>Spring Essence: The Poetry of Hồ Xuân Hương</i> được xuất bản tại Hoa Kỳ năm 2000.<br/><br/>Kỳ họp Đại hội đồng lần thứ 41 (2021) tại Paris, UNESCO đã vinh danh và tham gia kỷ niệm 250 năm sinh nữ sĩ. Ngày 03-12-2022, Nghệ An chính thức tổ chức lễ vinh danh trọng thể.</p>",
        media: { type: "image", src: "https://drive.google.com/thumbnail?id=1a4oprQtU3kYhJrFXmuc_MyjJ_v0RNPk4&sz=w1000", url: "https://drive.google.com/file/d/1a4oprQtU3kYhJrFXmuc_MyjJ_v0RNPk4/view" }
      },
      {
        id: "s8",
        type: "complex",
        title: "8. Đánh giá về danh nhân",
        blocks: [
          {
            type: "text_media",
            title: "GS.TS.NGND Trần Đình Sử",
            html: "<p>Thơ Hồ Xuân Hương thể hiện một tư tưởng nhân văn, nhân bản mang tính nhân loại sâu sắc với hạt nhân là đấu tranh đòi quyền sống cho con người.</p>",
            media: { type: "image", src: "https://drive.google.com/thumbnail?id=1z6378v9CzuQTs3dr3z4sbb2SgmQ1fINJ&sz=w1000", url: "https://drive.google.com/file/d/1z6378v9CzuQTs3dr3z4sbb2SgmQ1fINJ/view" }
          },
          {
            type: "text_media",
            title: "Nhà văn Lady Borton",
            html: "<p>Bà là một hiện tượng khác thường, phi thường. Cuộc đời và sự nghiệp thi ca của bà hẳn đã neo vào dòng phả hệ những nữ thi sĩ Việt Nam tiêu biểu như những người thầy.</p>",
            media: { type: "image", src: "https://drive.google.com/thumbnail?id=1bHnfMk--V9710doe673StKMsoRbGYH8r&sz=w1000", url: "https://drive.google.com/file/d/1bHnfMk--V9710doe673StKMsoRbGYH8r/view" }
          },
          {
            type: "text_media",
            title: "Nghị quyết 41C/15 (UNESCO)",
            html: "<p>Hồ Xuân Hương là hiện tượng văn hóa - thẩm mỹ đặc biệt với hệ thống quan niệm độc đáo qua các tác phẩm thi ca.</p>",
            media: { type: "image", src: "https://drive.google.com/thumbnail?id=1Yd3FAXyG83gxGrg2kT3Ll8bhxoBL4qHt&sz=w1000", url: "https://drive.google.com/file/d/1Yd3FAXyG83gxGrg2kT3Ll8bhxoBL4qHt/view" }
          }
        ]
      },
      {
        id: "s9",
        type: "game",
        title: "9. Hoạt động Ngâm thơ",
        html: "<p>Hoạt động ngâm thơ các tác phẩm nổi bật của nữ sĩ.</p>",
        taskUrl: "https://aseanmotbian.my.canva.site/ngamthohoxuanhuong"
      },
      {
        id: "s10",
        type: "game",
        title: "10. Trò chơi Trắc nghiệm (Nhiều lựa chọn)",
        html: "<p>Tham gia trò chơi Canva tương tác chuyên đề về Hồ Xuân Hương.</p>",
        taskUrl: "https://aseanmotbian.my.canva.site/tracnghiemhoxuanhuong"
      },
      {
        id: "s11",
        type: "quiz",
        title: "11. Trắc nghiệm đúng/sai",
        taskUrl: "https://aseanmotbian.my.canva.site/tr-c-nghi-m-ng-sai-th-h-xu-n-h-ng",
        questions: [
          { q: "Bài thơ 'Thân em vừa trắng lại vừa tròn...' là bài Tự Tình do Hồ Xuân Hương sáng tác.", a: "S" },
          { q: "Nội dung bài thơ Bánh trôi nước phản ánh về số phận của người phụ nữ Việt Nam trong xã hội phong kiến.", a: "Đ" },
          { q: "Bài thơ Bánh trôi nước có sử dụng nghệ thuật tu từ ẩn dụ đặc sắc.", a: "Đ" },
          { q: "Dù bị phân biệt bởi tư tưởng “trọng nam khinh nữ” nhưng người phụ nữ Việt Nam vẫn giữ lòng thuỷ chung son sắt.", a: "Đ" },
          { q: "Bà đi nhiều nơi và thân thiết với nhiều danh sĩ, có Nguyễn Du. Cuộc đời Hồ Xuân Hương lận đận, éo le.", a: "Đ" },
          { q: "Đối tượng thường được đề cập đến nhất trong thơ Hồ Xuân Hương là những người phụ nữ hạnh phúc.", a: "S" },
          { q: "Hồ Xuân Hương là nhà thơ phụ nữ viết về phụ nữ, trào phúng mà trữ tình, đậm đà chất dân gian.", a: "Đ" },
          { q: "Hồ Xuân Hương chỉ viết thơ bằng chữ Nôm. Vì vậy, bà được mệnh danh là “Bà Chúa thơ Nôm”.", a: "S" }
        ]
      }
    ]
  },
  {
    id: "nguyen-dinh-chieu",
    name: "Nguyễn Đình Chiểu",
    sidebarIcon: "visibility",
    title: "Ngòi bút thép",
    quote: '"Chở bao nhiêu đạo thuyền không khẳm / Đâm mấy thằng gian bút chẳng tà."',
    bioTitle: "Tiểu sử",
    bio: "Nguyễn Đình Chiểu (1822–1888), hay Đồ Chiểu, là tấm gương sáng ngời về nghị lực phi thường và lòng yêu nước sắt son. Dù bị mù lòa ở tuổi 27, ông vẫn mở trường dạy học, bốc thuốc chữa bệnh cho dân. Khi Pháp xâm lược, ông dùng ngòi bút làm vũ khí sắc bén cổ vũ sĩ khí Nam Bộ.",
    lifespan: "1822 - 1888",
    hometown: "Bia Quốc Học, Gia Định",
    image: "https://upload.wikimedia.org/wikipedia/commons/d/d7/Ch%C3%A2n_dung_Nguy%E1%BB%85n_%C4%90%C3%ACnh_Chi%E1%BB%83u.jpg",
    imageCaptionTitle: "Khí phách Nam Bộ",
    imageTitle: "Lục Vân Tiên",
    imageDesc: "Truyện thơ cổ vũ tinh thần trượng nghĩa, bảo vệ cương thường.",
    achievements: [
      { title: "Lục Vân Tiên", desc: "Sáng tác truyện thơ Lục Vân Tiên đề cao đạo lý làm người - thấm đẫm phong cách Nam Bộ." },
      { title: "Văn tế nghĩa sĩ Cần Giuộc", desc: "Dựng bức tượng đài bi tráng đầu tiên trong lịch sử văn học về người nông dân." },
      { title: "Bất hơp tác với Pháp", desc: "Thà chịu mù lòa trong nghèo khó chứ kiên quyết từ chối bổng lộc của thực dân Pháp đến hơi thở cuối." }
    ],
    faqs: [
      "Tại sao Đồ Chiểu thà mù chứ không nhìn kẻ thù?",
      "Thông điệp chính trong truyện thơ Lục Vân Tiên?",
      "Hình tượng người nông dân nghĩa sĩ được ông phác hoạ như thế nào?"
    ],
    chatAvatar: "https://upload.wikimedia.org/wikipedia/commons/d/d7/Ch%C3%A2n_dung_Nguy%E1%BB%85n_%C4%90%C3%ACnh_Chi%E1%BB%83u.jpg",
    headerAvatar: "https://upload.wikimedia.org/wikipedia/commons/d/d7/Ch%C3%A2n_dung_Nguy%E1%BB%85n_%C4%90%C3%ACnh_Chi%E1%BB%83u.jpg",
    chatRole: "sĩ phu yêu nước Nam Bộ",
    gemLink: "https://gemini.google.com/gem/19jR9Wt_QEhXDsPczZnvNMxd9a_ki_x5_?usp=sharing",
    initialAIChat: `
      <h3 class="font-headline text-lg text-primary mb-3">Vũ Khí Bằng Ngòi Bút</h3>
      <div class="space-y-4 text-on-surface/90 text-[15px] leading-relaxed font-body">
        <p>Chào con, lão đây là Đồ Chiểu. Mắt lão tuy không thu vào cảnh sắc thế gian nữa, nhưng lòng lão thì luôn rực sáng thứ ánh dương của đạo nghĩa làm người.</p>
        <p>Nước mất nhà tan, tuy đôi tay không thể vung gươm chém giặc Tây súng nổ binh reo, thì lão dùng chính ngòi bút này mà mắng nhiếc kẻ phản quốc đoạt quyền, để gọi hồn nghĩa sĩ vì dân mà gục ngã tại Cần Giuộc dẫu chỉ có ngọn giáo tre và manh áo vải.</p>
        <p>Con có trăn trở gì về đạo đức hay tình yêu nước thương nòi muốn hỏi lão chăng?</p>
      </div>`,
    suggestedQuestions: [
      { icon: "visibility_off", text: "Tại sao Đồ Chiểu thà mù chứ không nhìn kẻ thù?", answer: "Vì mắt lão đã mù lòa không thấy thái bình, nhưng tâm lão vẫn sáng rõ tà chánh. Khi Pháp dụ dỗ trả lại ruộng đất và chữa mắt, lão dứt khoát từ chối, bởi lão thà sống trong tăm tối mà giữ trọn khí tiết làm người phương Nam, còn hơn sáng mắt mà phải luồn cúi thân khuyển mã cho giặc ngoại xâm." },
      { icon: "menu_book", text: "Thông điệp chính trong truyện thơ Lục Vân Tiên?", answer: "Đó là triết lý sống cao đẹp trọng nghĩa khinh tài 'Kiến ngãi bất vi vô dõng dã'. Người tốt trải qua bao hoạn nạn thử thách cuối cùng sẽ được đền đáp xứng đáng. Lão muốn truyền lại một bài ca về lòng trung hiếu, tiết nghĩa cho mọi người con Nam Bộ." },
      { icon: "group", text: "Hình tượng người nông dân nghĩa sĩ được ông phác hoạ như thế nào?", answer: "Họ vốn là những nông dân nghèo cày cuốc, chưa từng tập việc đao cung, nhưng khi nước nhà nguy biến đã tự nguyện đứng lên chống Pháp. Chẳng cần gươm giáo sáng lòa, chỉ bằng 'một ngọn tầm vông', 'hỏa mai đánh bằng rơm con cúi', họ đã tạo nên khí phách ngút trời, trở thành tượng đài bi tráng nhất trong văn học nước nhà." },
      { icon: "swords", text: "Tại sao dùng bút thay đao gươm?", answer: "Vì mắt lão đã mù lòa, thân thể già yếu không xông pha trận mạc được. Nhưng lòng yêu nước không giới hạn ở sức vóc. Ngòi bút của lão có thể châm biếm, làm thức tỉnh lòng tự tôn dân tộc." },
      { icon: "menu_book", text: "Bài học từ Lục Vân Tiên?", answer: "Đó là lòng trung hiếu, tiết nghĩa, tinh thần trọng nghĩa khinh tài 'Kiến ngãi bất vi vô dõng dã'. Người tốt trải qua bao hoạn nạn cuối cùng sẽ được đền đáp." },
      { icon: "group", text: "Hình tượng nghĩa sĩ Cần Giuộc?", answer: "Họ vốn là những nông dân nghèo cày cuốc, chưa từng tập việc đao cung, nhưng khi nước nhà nguy biến đã tự nguyện đứng lên chống Pháp, lấy gậy tầm vông đánh đuổi súng đạn, khí phách ngút trời." }
    ],
    resources: [
      {
        categoryTitle: "Hình ảnh tư liệu",
        items: [
          {
            title: "Chân dung Nguyễn Đình Chiểu",
            link: "https://drive.google.com/file/d/10x1eprJQKcpfVPfZAX8mYuPjhbSR41sp/view?usp=drive_link",
            thumbnail: "https://drive.google.com/thumbnail?id=10x1eprJQKcpfVPfZAX8mYuPjhbSR41sp&sz=w1000",
            type: "image"
          }
        ]
      }
    ],
    learningModules: [
      {
        id: "s1",
        type: "text_media",
        title: "1. Bối cảnh thời đại",
        html: "<p>Nguyễn Đình Chiểu sống trong giai đoạn lịch sử đầy biến động và đau thương thế kỷ XIX. Đất nước dưới sự trị vì của triều Nguyễn suy yếu và đứng trước họa xâm lăng của Pháp. Thực dân Pháp nổ súng đánh chiếm Đà Nẵng (1858), Gia Định và ba tỉnh miền Đông Nam Kỳ. Triều đình nhu nhược cắt đất cầu hòa, trong khi sĩ phu và nhân dân Nam Bộ dũng cảm đứng lên kháng chiến chống giặc Pháp.</p>",
        media: { type: "video", url: "https://www.youtube.com/results?search_query=Th%E1%BB%B1c+d%C3%A2n+Ph%C3%A1p+x%C3%A2m+l%C6%B0%E1%BB%A3c+Nam+K%E1%BB%B3" }
      },
      {
        id: "s2",
        type: "text_media",
        title: "2. Cuộc đời",
        html: "<p>Nguyễn Đình Chiểu (1822 – 1888), tự Mạnh Trạch, hiệu Hối Trai, sinh tại Gia Định. Năm 1843 ông đỗ Tú tài. Khi đang chuẩn bị thi Hội năm 1849 ở Huế, ông nghe tin mẹ mất, liền quay về chịu tang. Vì khóc mẹ quá thương tâm cùng với vất vả đường sá, ông bị mù mắt.</p><p class='mt-3'>Vượt qua bi kịch lớn lao, ông về Gia Định mở trường dạy học, bốc thuốc và làm thơ. Khi Pháp chiếm Gia Định, ông xuôi về Ba Tri (Bến Tre), giữ vững khí tiết bất hợp tác với giặc Pháp đến hơi thở cuối cùng.</p>",
        media: { type: "image", src: "https://drive.google.com/thumbnail?id=10x1eprJQKcpfVPfZAX8mYuPjhbSR41sp&sz=w1000", url: "https://drive.google.com/file/d/10x1eprJQKcpfVPfZAX8mYuPjhbSR41sp/view?usp=drive_link" },
        task: "Khai thác tư liệu và vẽ sơ đồ tư duy tóm tắt về cuộc đời Nguyễn Đình Chiểu.",
        taskUrl: "https://aseanmotbian.my.canva.site/sodotuduynguyendinhchieu"
      },
      {
        id: "s3",
        type: "text_media",
        title: "3. Sự nghiệp – hoạt động",
        html: "<p>Tóm tắt tiến trình hoạt động:<br/>- 1843: Thi đỗ Tú tài tại trường thi Gia Định.<br/>- 1851: Mở trường dạy học tại Bình Vi (Gia Định), làm nghề bốc thuốc và sáng tác truyện Dương Tử - Hà Mậu.<br/>- 1859: Pháp đánh Gia Định, ông chạy về quê vợ viết Lục Vân Tiên cổ vũ tinh thần hiệp nghĩa.<br/>- 1861: Sáng tác bài Văn tế nghĩa sĩ Cần Giuộc - án văn yêu nước bất hủ.<br/>- 1862: Viết Ngự Tiều y thuật vấn đáp kết hợp y học và lòng yêu nước.<br/>- 1864, 1868: Viết các bài văn tế, thơ điếu khóc các vị anh hùng Trương Định, Phan Tòng.<br/>- 1884-1888: Từ chối bổng lộc dụ dỗ của Pháp, giữ trọn khí tiết đến khi mất ngày 3/7/1888 tại Ba Tri.</p>",
        media: { type: "video", url: "https://www.youtube.com/results?search_query=Phim+t%C3%A0i+li%E1%BB%87u+Nguy%E1%BB%85n+%C4%90%C3%ACnh+Chi%E1%BB%83u" },
        task: "Hãy tóm tắt những sự kiện chính liên quan đến cuộc đời danh nhân Nguyễn Đình Chiểu trên timeline.",
        taskUrl: "https://aseanmotbian.my.canva.site/timelinenguyendinhchieu"
      },
      {
        id: "s4",
        type: "complex",
        title: "4. Đóng góp nổi bật danh nhân",
        blocks: [
          {
            type: "text_media",
            title: "Ngọn cờ đầu văn học yêu nước cận đại",
            html: "<p>Bằng ngòi bút, ông phản ánh hiện thực Nam Bộ nửa cuối thế kỷ XIX với tinh thần chiến đấu sắc bén. Lục Vân Tiên đề cao đạo lý trung nghĩa, Văn tế nghĩa sĩ Cần Giuộc dựng lên bức tượng đài bi tráng về người nông dân nghĩa sĩ.</p>"
          },
          {
            type: "text_media",
            title: "Tấm gương Sư đạo và Y đức ngời sáng",
            html: "<p>Dạy học tận tụy (được gọi kính cẩn là cụ Đồ Chiểu) và bốc thuốc chữa bệnh cứu người vô điều kiện. Viết Ngự Tiều y thuật vấn đáp truyền đạt đạo làm thuốc và tấm lòng nhân nghĩa.</p>"
          },
          {
            type: "table_task",
            task: "Tìm hiểu ý nghĩa các tác phẩm nổi bật của Nguyễn Đình Chiểu.",
            taskUrl: "https://aseanmotbian.my.canva.site/thuyettrinhnguyendinhchieu",
            headers: ["Tác phẩm", "Thể loại", "Nội dung giáo dục"],
            rows: [
              ["Lục Vân Tiên", "Truyện thơ Nôm", "Đề cao tinh thần hiệp nghĩa, trung hiếu, trừng trị kẻ gian ác"],
              ["Văn tế nghĩa sĩ Cần Giuộc", "Văn tế", "Biểu dương tinh thần yêu nước, quả cảm chống giặc của người nông dân"],
              ["Ngự Tiều y thuật vấn đáp", "Truyện y học Nôm", "Truyền dạy y lý, y đức đạo làm thuốc gắn liền với yêu nước"]
            ]
          }
        ]
      },
      {
        id: "s5",
        type: "text_media",
        title: "5. Lịch sử vinh danh",
        html: "<p>Cụ Đồ Chiểu được nhân dân Nam Bộ vô cùng yêu kính. Đền thờ và lăng mộ ông tại xã An Đức, huyện Ba Tri được xếp hạng di tích quốc gia đặc biệt năm 2016. Nhiều trường học và con đường cả nước mang tên ông. Năm 2021, UNESCO chính thức ra nghị quyết vinh danh và cùng kỷ niệm 200 năm ngày sinh của ông vào năm 2022.</p>",
        media: { type: "image", src: "https://drive.google.com/thumbnail?id=10x1eprJQKcpfVPfZAX8mYuPjhbSR41sp&sz=w1000", url: "https://drive.google.com/file/d/10x1eprJQKcpfVPfZAX8mYuPjhbSR41sp/view?usp=drive_link" }
      },
      {
        id: "s6",
        type: "complex",
        title: "6. Đánh giá về danh nhân",
        blocks: [
          {
            type: "text_media",
            title: "Thủ tướng Phạm Văn Đồng",
            html: "<p>\"Trên trời có những vì sao có ánh sáng khác thường, nhưng con mắt của chúng ta phải chăm chú nhìn thì mới thấy, và càng nhìn thì càng thấy sáng. Văn chương của Nguyễn Đình Chiểu cũng vậy.\"</p>"
          },
          {
            type: "text_media",
            title: "Giáo sư Trần Văn Giàu",
            html: "<p>Đánh giá Nguyễn Đình Chiểu là người mở đầu cho dòng văn học yêu nước chống Pháp ở Việt Nam nửa cuối thế kỷ XIX. Văn tế nghĩa sĩ Cần Giuộc là tượng đài nghệ thuật bất hủ về người nông dân.</p>"
          },
          {
            type: "text_media",
            title: "Nhân dân Nam Bộ",
            html: "<p>Tôn vinh cụ là ngôi sao sáng trên bầu trời văn nghệ miền Nam, học thuộc lòng Lục Vân Tiên như chuẩn mực sống trọng nghĩa khinh tài, thà mù mà giữ sạch lòng son.</p>"
          }
        ]
      },
      {
        id: "s7",
        type: "text_media",
        title: "7. Di sản để lại",
        html: "<p>Bao gồm: di tích quốc gia đặc biệt đền thờ lăng mộ Ba Tri (nơi yên nghỉ của ông cùng vợ và con gái Sương Nguyệt Anh); Di sản văn hóa phi vật thể Lễ hội truyền thống ngày 1/7 hàng năm với nói thơ Vân Tiên xướng họa; và di sản văn học, y học, giáo dục để lại triết lý làm người sâu sắc.</p>",
        media: { type: "image", src: "https://drive.google.com/thumbnail?id=10x1eprJQKcpfVPfZAX8mYuPjhbSR41sp&sz=w1000", url: "https://drive.google.com/file/d/10x1eprJQKcpfVPfZAX8mYuPjhbSR41sp/view?usp=drive_link" },
        task: "Xây dựng bài thuyết trình giới thiệu di sản của danh nhân Nguyễn Đình Chiểu.",
        taskUrl: "https://aseanmotbian.my.canva.site/disannguyendinhchieu"
      },
      {
        id: "s8",
        type: "quiz",
        title: "8. Trắc nghiệm đúng/sai",
        taskUrl: "https://aseanmotbian.my.canva.site/tracnghiemdungsaiungdung",
        questions: [
          { q: "Nguyễn Đình Chiểu là nhà thơ tiêu biểu cho phong trào kháng Pháp ở Nam Kỳ.", a: "Đ" },
          { q: "Ông chủ trương dùng bạo lực vũ trang trực tiếp để chống giặc và từ bỏ hoàn toàn nghiệp cầm bút.", a: "S" },
          { q: "Tư tưởng chủ đạo trong sáng tác của ông là sự kết hợp sâu sắc giữa đạo lý truyền thống và lòng yêu nước.", a: "Đ" },
          { q: "Các tác phẩm của ông chỉ tập trung vào việc truyền bá các học thuyết Nho gia giáo điều thuần túy.", a: "S" },
          { q: "Bài Văn tế nghĩa sĩ Cần Giuộc khắc họa thành công hình tượng người anh hùng nông dân chống ngoại xâm.", a: "Đ" },
          { q: "Trước khi đứng lên đánh giặc, các nghĩa sĩ trong bài văn tế vốn là những binh lính chính quy của triều đình.", a: "S" },
          { q: "Văn tế nghĩa sĩ Cần Giuộc khẳng định sức mạnh tự nguyện và lòng căm thù giặc của nhân dân Nam Bộ.", a: "Đ" },
          { q: "Cuộc đời Nguyễn Đình Chiểu là tấm gương sáng ngời về nghị lực sống phi thường và lòng trung kiên với Tổ quốc.", a: "Đ" },
          { q: "Khi bị mù lòa, ông đã chấm dứt hoàn toàn các hoạt động y học, giáo dục để tập trung nghỉ ngơi.", a: "S" }
        ]
      }
    ]
  },
  {
    id: "ho-chi-minh",
    name: "Hồ Chí Minh",
    sidebarIcon: "star",
    title: "Vị cha già dân tộc",
    quote: '"Không có gì quý hơn độc lập, tự do."',
    bioTitle: "Tiểu sử",
    bio: "Chủ tịch Hồ Chí Minh (1890–1969), người sáng lập Đảng Cộng sản Việt Nam, là vị lãnh tụ thiên tài của giai cấp công nhân và nhân dân Việt Nam. Người đã cống hiến trọn đời cho sự nghiệp giải phóng dân tộc, đấu tranh cho hòa bình và tiến bộ nhân loại. Tư tưởng, đạo đức của Người là tài sản tinh thần vô giá.",
    lifespan: "1890 - 1969",
    hometown: "Kim Liên, Nam Đàn",
    image: "https://drive.google.com/thumbnail?id=1D65uysbClBc4-Vxdte22RJczbw59T22O&sz=w1000",
    imageCaptionTitle: "Độc lập Tự do",
    imageTitle: "Bản Tuyên ngôn độc lập",
    imageDesc: "Áng văn thấm đẫm ý chí dân tộc, khai sinh nước Việt Nam mới.",
    achievements: [
      { title: "Tìm Ra Con Đường Cứu Nước", desc: "Xuất dương tìm đường, sáng lập Đảng Cộng sản Việt Nam (1930) mang ánh sáng cho cách mạng." },
      { title: "Khai Sinh Việt Nam Dân Chủ Cộng Hoà", desc: "Đọc Tuyên ngôn Độc lập tại quảng trường Ba Đình ngày 2/9/1945." },
      { title: "Danh Nhân Văn Hoá Thế Giới", desc: "Lãnh đạo nhân dân kháng chiến. Được UNESCO vinh danh Anh hùng dân tộc, danh nhân văn hóa (1990)." }
    ],
    faqs: [
      "Tại sao Bác quyết định sang phương Tây năm 1911?",
      "Cảm xúc của Bác khi đọc Tuyên Ngôn Độc Lập?",
      "Bác dặn dò thanh niên điều gì trong di chúc?"
    ],
    chatAvatar: "https://drive.google.com/thumbnail?id=1D65uysbClBc4-Vxdte22RJczbw59T22O&sz=w1000",
    headerAvatar: "https://drive.google.com/thumbnail?id=1D65uysbClBc4-Vxdte22RJczbw59T22O&sz=w1000",
    chatRole: "Anh hùng giải phóng dân tộc",
    gemLink: "https://gemini.google.com/gem/1MbwVXEdUHAlPIxBn_vx2t8fVII67NviY?usp=sharing",
    initialAIChat: `
      <h3 class="font-headline text-lg text-primary mb-3">Con Đường Của Đồng Bào</h3>
      <div class="space-y-4 text-on-surface/90 text-[15px] leading-relaxed font-body">
        <p>Chào cháu. Bác rất vui khi thế hệ trẻ tụi cháu vẫn giữ được tinh thần ham học và tìm hiểu về lịch sử vẻ vang của dân tộc mình.</p>
        <p>Trong chặng đường cứu nước, dù gian nan đói khổ muôn trùng, Bác chỉ mang theo một ước muốn tột bậc: Làm sao cho nước ta được hoàn toàn độc lập, dân ta được hoàn toàn tự do, đồng bào quê nhà ai cũng có cơm ăn áo mặc, ai cũng được học hành.</p>
        <p>Thanh niên tụi cháu là rường cột của nước nhà. Cháu có muốn trao đổi về con đường cách mạng hay lời dặn của Bác chăng?</p>
      </div>`,
    suggestedQuestions: [
      { icon: "directions_boat", text: "Tại sao Bác quyết định sang phương Tây năm 1911?", answer: "Vì Bác chứng kiến cảnh nước mất nhà tan, nhân dân lầm than nô lệ. Các phong trào yêu nước thời đó dù anh dũng nhưng đều thất bại. Bác quyết tâm sang phương Tây, tìm đến tận nơi mà người ta hô hào 'Tự do - Bình đẳng - Bác ái' để xem họ làm thế nào, rồi trở về giúp đồng bào ta." },
      { icon: "flag", text: "Cảm xúc của Bác khi đọc Tuyên Ngôn Độc Lập?", answer: "Đó là một niềm hạnh phúc vô bờ bến. Đứng tại Quảng trường Ba Đình ngày 2/9/1945, Bác thay mặt chính phủ lâm thời đọc bản Tuyên ngôn Độc lập, chính thức khai sinh ra nước Việt Nam Dân chủ Cộng hòa, chấm dứt khát vọng đằng đẵng hàng ngàn năm phong kiến và hơn tám mươi năm đô hộ nô lệ." },
      { icon: "wc", text: "Bác dặn dò thanh niên điều gì trong di chúc?", answer: "Bác luôn căn dặn thanh niên phải 'vừa hồng vừa chuyên'. Bồi dưỡng thế hệ cách mạng cho đời sau là một việc rất quan trọng và rất cần thiết. Thanh niên ta phải có tài, nhưng quan trọng hơn cả là phải giữ được đạo đức cách mạng trong sáng, hết lòng phụng sự Tổ quốc, phục vụ nhân dân." },
      { icon: "directions_boat", text: "Tại sao Bác ra đi tìm đường cứu nước?", answer: "Vì Bác chứng kiến cảnh nước mất nhà tan, nhân dân lầm than nô lệ. Các phong trào yêu nước thời đó đều thất bại. Bác quyết tâm sang phương Tây xem họ làm thế nào, rồi trở về giúp đồng bào ta." },
      { icon: "flag", text: "Cảm xúc của Bác ngày Độc Lập?", answer: "Đó là một niềm hạnh phúc tột độ. Đứng tại Quảng trường Ba Đình ngày 2/9/1945, Bác đọc bản Tuyên ngôn Độc lập, chính thức khai sinh ra nước Việt Nam Dân chủ Cộng hòa, chấm dứt ngàn năm phong kiến và trăm năm đô hộ." },
      { icon: "wc", text: "Lời khuyên của Bác với thế hệ mai sau?", answer: "Bác luôn căn dặn thanh niên phải 'vừa hồng vừa chuyên'. Có đức mà không có tài thì làm việc gì cũng khó, có tài mà không có đức là người vô dụng. Hãy ra sức học tập để kiến thiết nước nhà." }
    ],
    resources: [
      {
        categoryTitle: "Hình ảnh tư liệu",
        items: [
          {
            title: "Chân dung Chủ tịch Hồ Chí Minh",
            link: "https://drive.google.com/file/d/1D65uysbClBc4-Vxdte22RJczbw59T22O/view?usp=drive_link",
            thumbnail: "https://drive.google.com/thumbnail?id=1D65uysbClBc4-Vxdte22RJczbw59T22O&sz=w1000",
            type: "image"
          }
        ]
      }
    ],
    learningModules: [
      {
        id: "s1",
        type: "text_media",
        title: "1. Bối cảnh thời đại",
        html: "<p>Hồ Chí Minh sống trong thời đại lịch sử có những biến động dữ dội. Dưới ách đô hộ của thực dân Pháp, nhân dân Việt Nam chịu ách bóc lột nặng nề, khát khao độc lập cháy bỏng. Các phong trào yêu nước chống Pháp cuối thế kỷ XIX, đầu thế kỷ XX theo khuynh hướng phong kiến hay dân chủ tư sản đều thất bại, đưa cách mạng rơi vào khủng hoảng đường lối cứu nước cứu dân sâu sắc.</p><p class='mt-3'>Trên thế giới, chủ nghĩa tư bản chuyển sang giai đoạn đế quốc, ráo riết xâm chiếm thuộc địa. Phong trào đấu tranh của nhân dân thuộc địa dấy lên mạnh mẽ, tạo nguồn cảm hứng và cơ sở để Người đi tìm con đường cách mạng mới.</p>",
        media: { type: "video", url: "https://www.youtube.com/results?search_query=C%C3%A1ch+m%E1%BA%A1ng+Vi%E1%BB%87t+Nam+cu%E1%BB%91i+th%E1%BA%BF+k%E1%BB%B7+XIX+đầu+th%E1%BA%BF+k%E1%BB%B7+XX" }
      },
      {
        id: "s2",
        type: "text_media",
        title: "2. Cuộc đời",
        html: "<p>Chủ tịch Hồ Chí Minh (Nguyễn Sinh Cung, Nguyễn Tất Thành, Nguyễn Ái Quốc) sinh ngày 19/5/1890 trong gia đình nhà nho yêu nước tại Nghệ An. Quê nội ở làng Sen, quê ngoại ở làng Chùa. Người học tập tại Huế và trường Quốc học Huế.</p><p class='mt-3'>Năm 1911, Người rời cảng Nhà Rồng ra đi tìm con đường giải thoát dân tộc. Trải qua 30 năm bôn ba khắp thế giới, vượt qua muôn vàn gian khổ, Người tìm ra ánh sáng cách mạng vô sản, trở về trực tiếp lãnh đạo cách mạng Việt Nam đi từ thắng lợi này đến thắng lợi khác. Người được UNESCO vinh danh Anh hùng giải phóng dân tộc và nhà văn hóa kiệt xuất năm 1990.</p>",
        media: { type: "image", src: "https://drive.google.com/thumbnail?id=1D65uysbClBc4-Vxdte22RJczbw59T22O&sz=w1000", url: "https://drive.google.com/file/d/1D65uysbClBc4-Vxdte22RJczbw59T22O/view?usp=drive_link" },
        task: "Xây dựng sơ đồ tư duy tóm tắt về cuộc đời và sự nghiệp tìm đường cứu nước của Bác Hồ.",
        taskUrl: "https://aseanmotbian.my.canva.site/sodotuduyhochiminh"
      },
      {
        id: "s3",
        type: "text_media",
        title: "3. Sự nghiệp – hoạt động",
        html: "<p>Các dấu mốc quan trọng:<br/>- 1911: Rời Tổ quốc tìm đường cứu nước.<br/>- 1920: Tham gia sáng lập Đảng Cộng sản Pháp, tìm ra con đường cách mạng vô sản.<br/>- 1925: Sáng lập Hội Việt Nam Cách mạng Thanh niên tại Quảng Châu.<br/>- 1930: Sáng lập Đảng Cộng sản Việt Nam.<br/>- 1941: Trở về nước sau 30 năm bôn ba, xây dựng căn cứ địa Pác Bó.<br/>- 1945: Lãnh đạo Tổng khởi nghĩa tháng Tám và đọc Tuyên ngôn độc lập ngày 2/9.<br/>- 1946-1954: Lãnh đạo cuộc kháng chiến chống Pháp, kết thúc với chiến thắng Điện Biên Phủ.<br/>- 1954-1969: Lãnh đạo cách mạng xây dựng miền Bắc và đấu tranh giải phóng miền Nam thống nhất đất nước. Qua đời ngày 2/9/1969.</p>",
        media: { type: "video", url: "https://www.youtube.com/results?search_query=H%C3%A0nh+tr%C3%ACnh+theo+ch%C3%A2n+B%C3%A1c" },
        task: "Tóm tắt những sự kiện chính liên quan đến cuộc đời danh nhân Hồ Chí Minh trên timeline.",
        taskUrl: "https://aseanmotbian.my.canva.site/timelinehochiminh"
      },
      {
        id: "s4",
        type: "complex",
        title: "4. Đóng góp nổi bật danh nhân",
        blocks: [
          {
            type: "text_media",
            title: "Chính trị - tư tưởng",
            html: "<p>Tìm ra con đường cứu nước đúng đắn cho dân tộc, sáng lập Đảng Cộng sản Việt Nam (1930), lãnh đạo cách mạng giải phóng dân tộc thành công, khai sinh nước Việt Nam Dân chủ Cộng hòa (1945), xây dựng hệ thống lý luận cách mạng sâu sắc.</p>"
          },
          {
            type: "text_media",
            title: "Văn học - nghệ thuật & báo chí",
            html: "<p>đại thi hào sáng tác Nhật ký trong tù (133 bài thơ chữ Hán), Tuyên ngôn độc lập... Đồng thời là người đặt nền móng cho báo chí cách mạng Việt Nam, sáng lập báo Le Paria (1922), báo Thanh niên (1925).</p>"
          },
          {
            type: "text_media",
            title: "Giáo dục & đạo đức",
            html: "<p>Sáng lập phong trào Bình dân học vụ (Sắc lệnh 19 và 20 năm 1945) giúp hàng triệu người dân thoát mù chữ; xây dựng triết lý học đi đôi với hành; để lại hệ chuẩn mực đạo đức cách mạng: Cần, Kiệm, Liêm, Chính, Chí công vô tư.</p>"
          },
          {
            type: "table_task",
            task: "Tìm hiểu và lập bảng các tác phẩm chính luận, nghệ thuật tiêu biểu của Bác Hồ.",
            taskUrl: "https://aseanmotbian.my.canva.site/thuyettrinhhochiminh",
            headers: ["Tác phẩm", "Thể loại", "Giá trị đóng góp"],
            rows: [
              ["Đường Kách mệnh (1927)", "Lý luận chính trị", "Chuẩn bị tư tưởng, chính trị cho việc thành lập Đảng"],
              ["Tuyên ngôn độc lập (1945)", "Văn chính luận", "Khai sinh nước Việt Nam mới, khẳng định quyền tự do"],
              ["Nhật ký trong tù (1942-1943)", "Thơ ca chữ Hán", "Thể hiện ý chí thép, tâm hồn cao đẹp chốn lao tù"]
            ]
          }
        ]
      },
      {
        id: "s5",
        type: "text_media",
        title: "5. Lịch sử vinh danh",
        html: "<p>Được nhân dân tri tôn kính trọng là \"Cha già dân tộc\". Năm 1987, UNESCO thông qua Nghị quyết vinh danh Chủ tịch Hồ Chí Minh là \"Anh hùng giải phóng dân tộc và nhà văn hóa kiệt xuất của Việt Nam\" nhân dịp kỷ niệm 100 năm ngày sinh của Người (1890-1990).</p>",
        media: { type: "image", src: "https://drive.google.com/thumbnail?id=1D65uysbClBc4-Vxdte22RJczbw59T22O&sz=w1000", url: "https://drive.google.com/file/d/1D65uysbClBc4-Vxdte22RJczbw59T22O/view?usp=drive_link" }
      },
      {
        id: "s6",
        type: "complex",
        title: "6. Đánh giá về danh nhân",
        blocks: [
          {
            type: "text_media",
            title: "Chủ tịch Cuba Fidel Castro",
            html: "<p>\"Cuộc đời của đồng chí là một tấm gương sáng ngời những phẩm chất cách mạng và nhân đạo cao cả nhất... Hồ Chí Minh là nguồn cảm hứng đời đời bất diệt.\"</p>"
          },
          {
            type: "text_media",
            title: "Thủ tướng Ấn Độ Nehru",
            html: "<p>\"Một lãnh tụ có sự kết hợp hiếm có giữa lòng khoan dung tột độ và ý chí kiên quyết nhất... Người là nhân vật nổi bật nhất trong thời đại của chúng ta.\"</p>"
          },
          {
            type: "text_media",
            title: "Tổng thống Liên bang Nga V.Putin",
            html: "<p>\"Giá trị tư tưởng, đạo đức của Hồ Chí Minh vẫn là ngọn đuốc, là biểu tượng cho một nền văn hóa tương lai... Lịch sử mãi mãi nhắc tới Người như một bậc thánh nhân.\"</p>"
          },
          {
            type: "text_media",
            title: "Giám đốc UNESCO châu Á - Thái Bình Dương",
            html: "<p>\"Chỉ có ít nhân vật trong lịch sử trở thành một phần của huyền thoại ngay từ khi còn sống. Chủ tịch Hồ Chí Minh là một trong số đó.\"</p>"
          }
        ]
      },
      {
        id: "s7",
        type: "quiz",
        title: "7. Trắc nghiệm đúng/sai",
        taskUrl: "https://aseanmotbian.my.canva.site/tracnghiemdungsaihochiminh",
        questions: [
          { q: "Nghị quyết vinh danh Hồ Chí Minh được UNESCO thông qua tại kỳ họp thứ 24 ở Paris (Pháp).", a: "Đ" },
          { q: "UNESCO vinh danh Bác vì những cống hiến cho sự nghiệp giải phóng dân tộc Việt Nam và sự tiến bộ xã hội nhân loại.", a: "Đ" },
          { q: "Hồ Chí Minh chỉ thông thạo tiếng Việt và tiếng Hán, không học các ngoại ngữ phương Tây khác.", a: "S" },
          { q: "Tác phẩm Bản án chế độ thực dân Pháp được xuất bản lần đầu tiên tại Paris năm 1925 bằng tiếng Pháp.", a: "Đ" },
          { q: "Nhật ký trong tù là tập thơ được viết bằng chữ Quốc ngữ trong thời gian Bác ở chiến khu Việt Bắc.", a: "S" },
          { q: "Tập thơ Nhật ký trong tù đã được Thủ tướng Chính phủ công nhận là bảo vật quốc gia năm 2012.", a: "Đ" },
          { q: "Câu nói nổi tiếng 'Văn hóa soi đường cho quốc dân đi' được Bác phát biểu tại Hội nghị văn hóa toàn quốc năm 1946.", a: "Đ" },
          { q: "Hồ Chí Minh cho rằng trong kiến thiết nước nhà, văn hóa là phụ thuộc và đi sau kinh tế, chính trị.", a: "S" },
          { q: "Bản Tuyên ngôn độc lập đọc ngày 2/9/1945 đã trích dẫn những quyền tự do, bình đẳng thiêng liêng từ Tuyên ngôn của Mỹ và Pháp.", a: "Đ" }
        ]
      },
      {
        id: "s8",
        type: "integration",
        title: "8. Tích hợp liên môn",
        subjects: [
          {
            name: "Lớp 12 Ngữ văn - Thơ văn Hồ Chí Minh",
            html: "<p>Tìm hiểu phong cách nghệ thuật độc đáo của Hồ Chí Minh qua tập thơ Nhật ký trong tù và tác phẩm tiêu biểu Ngắm trăng (Vọng nguyệt), phản chiếu tinh thần lạc quan, thép gang trong lao tù.</p>",
            task: "Phân tích vẻ đẹp nội dung và hình thức của hai dòng thơ cuối bài Ngắm trăng."
          },
          {
            name: "Lớp 12 Lịch sử - Dấu ấn Hồ Chí Minh",
            html: "<p>Tìm hiểu về tầm ảnh hưởng sâu rộng của Chủ tịch Hồ Chí Minh đối với nhân dân Việt Nam và bạn bè quốc tế, được tri ân qua các công trình, quảng trường, tượng đài trên khắp thế giới.</p>",
            task: "Lập bảng thống kê những công trình tiêu biểu trên thế giới mang tên Hồ Chí Minh. Viết đoạn văn nêu ý nghĩa của việc học tập tấm gương đạo đức của Bác."
          },
          {
            name: "Lớp 10 GD Kinh tế & Pháp luật - Hiến pháp Việt Nam",
            html: "<p>Sau khi đọc Tuyên ngôn độc lập, Bác Hồ đã trực tiếp làm Trưởng ban soạn thảo Hiến pháp đầu tiên năm 1946, đặt nền móng cho nền pháp chế Việt Nam tự do dân chủ.</p>",
            task: "Viết một bài văn ngắn giới thiệu về tầm quan trọng của Hiến pháp 1946 do Bác Hồ chỉ đạo biên soạn."
          }
        ]
      }
    ]
  },
  {
    id: "le-quy-don",
    name: "Lê Quý Đôn",
    sidebarIcon: "local_library",
    title: "nhà bác học Trứ Danh",
    quote: '"Phi nông bất ổn, phi công bất phú, phi thương bất hoạt, phi trí bất hưng."',
    bioTitle: "Tiểu sử",
    bio: "Lê Quý Đôn (1726–1784), tên thật là Lê Danh Phương, tự Doãn Hậu, hiệu Quế Đường, là vị quan thời Lê Trung Hưng và là nhà bác học lớn nhất của Việt Nam thời phong kiến. Với trí tuệ uyên bác và tinh thần cần mẫn, ông để lại hàng trăm bộ sách đồ sộ bao trùm mọi lĩnh vực: triết học, lịch sử, địa lý và văn học.",
    lifespan: "1726 - 1784",
    hometown: "Diên Hà, Thái Bình",
    image: "https://drive.google.com/thumbnail?id=1iRU7wBnj8Va6hqayhWcy6zT81K4cWJFn&sz=w1000",
    imagePosition: "object-top",
    imageCaptionTitle: "Kho Tàng Tri Thức",
    imageTitle: "Phủ biên tạp lục",
    imageDesc: "Tác phẩm bách khoa về kinh tế, xã hội, lịch sử, địa lý xứ Đàng Trong.",
    achievements: [
      { title: "Vân đài loại ngữ", desc: "Soạn thảo tác phẩm bách khoa toàn thư đầu tiên của Việt Nam, bao quát triết học, địa lý, thiên văn." },
      { title: "Phủ biên tạp lục", desc: "Ghi chép cực kỳ chi tiết về địa lý, xã hội, kinh tế, phong tục của xứ Đàng Trong." },
      { title: "Đại Việt thông sử", desc: "Bộ sử đồ sộ chép lại toàn bộ thời kỳ triều Lê Sơ từ Lê Thái Tổ đến Lê Cung Hoàng." }
    ],
    faqs: [
      "Đóng góp lớn nhất của ngài cho văn hóa nước nhà là gì?",
      "Cuốn Phủ biên tạp lục được viết trong hoàn cảnh nào?",
      "Quan điểm 'Phi nông bất ổn...' có ý nghĩa như thế nào?"
    ],
    chatAvatar: "https://drive.google.com/thumbnail?id=1iRU7wBnj8Va6hqayhWcy6zT81K4cWJFn&sz=w1000",
    headerAvatar: "https://drive.google.com/thumbnail?id=1iRU7wBnj8Va6hqayhWcy6zT81K4cWJFn&sz=w1000",
    chatRole: "nhà bác học Uyên Thâm",
    gemLink: "https://gemini.google.com/gem/1Ly-XNihjk21yNzTso9OAP87SMCcQhfdw?usp=sharing",
    initialAIChat: `
      <h3 class="font-headline text-lg text-primary mb-3">Tri thức là sức mạnh của non sông</h3>
      <div class="space-y-4 text-on-surface/90 text-[15px] leading-relaxed font-body">
        <p>Chào vãn bối. Lão phu là Lê Quý Đôn. Sinh thời, lão phu quan niệm rằng bể học là vô bờ, người đứng trong trời đất đều phải lấy việc đọc sách, ghi chép làm trọng.</p>
        <p>Suốt đời lão phu đi nhiều, nghe nhiều, thấy gì cũng khảo cứu rồi ghi chép lại thành sách, từ chuyện thiên văn, địa lý cho đến phong tục, tập quán, sản vật mọi miền. Lão phu tin rằng tri thức chính là nền tảng chấn hưng đất nước.</p>
        <p>Vãn bối có điều gì còn vướng mắc về lịch sử Nam Bắc hay học thuật cổ kim, lão phu sẵn lòng giảng giải!</p>
      </div>`,
    suggestedQuestions: [
      { icon: "import_contacts", text: "Đóng góp lớn nhất của ngài cho văn hóa nước nhà là gì?", answer: "Đó là tinh thần nghiên cứu mang tính bách khoa. Lão phu đã để lại nhiều bộ sách đồ sộ như Vân đài loại ngữ, Phủ biên tạp lục, Đại Việt thông sử... hệ thống hóa lại toàn diện tri thức của dân tộc ta trên nhiều lĩnh vực tư tưởng và khoa học." },
      { icon: "landscape", text: "Cuốn Phủ biên tạp lục được viết trong hoàn cảnh nào?", answer: "Năm 1776, triều đình phái lão phu vào làm Hiệp trấn Thuận Hóa (xứ Đàng Trong). Tranh thủ thời gian này, lão phu đã vi hành khảo sát thực tế gần nửa năm và ghi chép lại toàn bộ tình hình kinh tế, chính trị, xã hội, cương vực của Đàng Trong." },
      { icon: "balance", text: "Quan điểm 'Phi nông bất ổn...' có ý nghĩa như thế nào?", answer: "Đó là triết lý nhìn nhận thời cuộc của lão phu: Không có nông nghiệp thì xã hội không vững (bất ổn); không có thủ công nghiệp thì không làm giàu được (bất phú); không có thương nghiệp thì kinh tế trì trệ (bất hoạt); và không có trí thức thì nước nhà không thể hưng thịnh (bất hưng)." },
      { icon: "menu_book", text: "Xin ngài cho biết về bộ sách Đại Việt thông sử?", answer: "Đại Việt thông sử, hay còn gọi là Lê Triều Thông Sử, là bộ kỳ thư lão phu dụng tâm biên soạn, chép lại toàn diện về triều đại nhà Lê Sơ. Lão phu đi sâu vào việc phân tích kinh tế, chế độ, luật pháp và sự nghiệp của các bậc khai quốc công thần, để vãn bối đời sau có được bức tranh tường tận về cội rễ làm nên sự hưng thịnh của dân tộc." },
      { icon: "psychology", text: "Ngài có lời khuyên nào cho thế hệ trẻ trong việc học hành?", answer: "Lão phu thường đúc kết rằng 'Dẫu có bạc vàng trăm vạn lạng cũng chẳng bằng một quyển sách hay'. Vãn bối ngày nay chớ nên bằng lòng với những điều sẵn có bề nổi. Phải chịu khó đi học trực tiếp, miệt mài khảo cứu, tai nghe, mắt thấy, tay ghi chép lại tường tận. Học mà không đi đôi với khảo cứu thực tế thì chỉ là thứ học suông, làm sao có thể giúp ích cho non sông." },
      { icon: "star", text: "Tại sao ngài được suy tôn là nhà bác học lớn nhất thời phong kiến?", answer: "Sở dĩ hậu thế ưu ái gọi lão phu như vậy, âu cũng bởi thói quen ghi chép mọi nơi mọi lúc và tâm hồn luôn khao khát được thấu tỏ bể học vô tận. Cuối đời, lão phu để lại mấy chục bộ sách, bao trùm sử học, địa lý, cho đến y học, thiên văn, triết lý. Sự am tường ấy một phần thiên bẩm, nhưng phần hơn là ở chữ 'cần cù' rèn mài miệt mài." }
    ],
    resources: [
      {
        categoryTitle: "Hình ảnh Tư liệu",
        items: [
          { title: "Chân dung Lê Quý Đôn", link: "https://drive.google.com/file/d/1iRU7wBnj8Va6hqayhWcy6zT81K4cWJFn/view?usp=drive_link", type: "image", thumbnail: "https://drive.google.com/thumbnail?id=1iRU7wBnj8Va6hqayhWcy6zT81K4cWJFn&sz=w1000" },
          { title: "Bắc Sứ Thông Lục", link: "https://drive.google.com/file/d/1_iiRc-tIyZBLQQe7XV1_v_FlG3U4giBR/view?usp=drive_link", type: "image", thumbnail: "https://drive.google.com/thumbnail?id=1_iiRc-tIyZBLQQe7XV1_v_FlG3U4giBR&sz=w1000" },
          { title: "Luật pháp cai trị", link: "https://drive.google.com/file/d/1BRvDGPDrAZ48CEkCZLkWxYn4gQOq96zy/view?usp=drive_link", type: "image", thumbnail: "https://drive.google.com/thumbnail?id=1BRvDGPDrAZ48CEkCZLkWxYn4gQOq96zy&sz=w1000" },
          { title: "Văn học sử", link: "https://drive.google.com/file/d/1HNnJLADttjo8wf5xr2DUO18KMdmLdQd6/view?usp=drive_link", type: "image", thumbnail: "https://drive.google.com/thumbnail?id=1HNnJLADttjo8wf5xr2DUO18KMdmLdQd6&sz=w1000" },
          { title: "Triết lý học đại thành", link: "https://drive.google.com/file/d/1j8KDwzyc9yCHM8zXhrZhxlr-yyuFPGut/view?usp=drive_link", type: "image", thumbnail: "https://drive.google.com/thumbnail?id=1j8KDwzyc9yCHM8zXhrZhxlr-yyuFPGut&sz=w1000" },
          { title: "Giao thoa tri thức Á-Âu", link: "https://drive.google.com/file/d/1o94CGyBP9DMShkzEsmUmGU94lP6y2vlc/view?usp=drive_link", type: "image", thumbnail: "https://drive.google.com/thumbnail?id=1o94CGyBP9DMShkzEsmUmGU94lP6y2vlc&sz=w1000" },
          { title: "Sự kiện UNESCO", link: "https://drive.google.com/file/d/1viFgPhlpcrwU5_aEhBIsifLfQwvLNW-y/view?usp=drive_link", type: "image", thumbnail: "https://drive.google.com/thumbnail?id=1viFgPhlpcrwU5_aEhBIsifLfQwvLNW-y&sz=w1000" },
          { title: "Khu di tích lịch sử", link: "https://drive.google.com/file/d/1wB5iPuinajoip0VKxprPh6Q3rbol20tr/view?usp=drive_link", type: "image", thumbnail: "https://drive.google.com/thumbnail?id=1wB5iPuinajoip0VKxprPh6Q3rbol20tr&sz=w1000" }
        ]
      }
    ],
    learningModules: [
      {
        id: "s1",
        type: "text_media",
        title: "1. Bối cảnh thời đại",
        html: "<p>Lê Quý Đôn sinh ra trong thế kỷ XVIII đầy biến động. Đàng Trong - Đàng Ngoài chia cắt. Nhưng đây cũng là thời kỳ luồng sinh khí văn hóa mới trỗi dậy, sự giao thương mở rộng không gian tri thức cho sĩ phu, thôi thúc ông thu thập và ghi chép bách khoa về lịch sử, địa lý và kinh đô.</p>",
        media: { type: "video", url: "https://youtu.be/tIknfs18ifw?si=KATxhe3Ic5Omshox" }
      },
      {
        id: "s2",
        type: "text_media",
        title: "2. Cuộc đời và Sự nghiệp",
        html: "<p>Nổi tiếng là thần đồng, mới 2 tuổi đã nhận biết mặt chữ. Ông đỗ Bảng Nhãn ở tuổi 27. Cả đời làm quan rèn giũa đạo đức cương nghị, đi vi hành hiểu đời sống bá tánh. Ông kiêm chức Lại bộ tả thị lang, Công bộ thượng thư... Mọi kiến thức dân gian đều được ông đúc kết và được thiên hạ gọi là 'túi khôn thời đại'.</p>",
        media: { type: "video", url: "https://www.youtube.com/results?search_query=Th%E1%BA%A7n+%C4%90%E1%BB%93ng+H%E1%BB%8D+L%C3%AA+-+Phim+C%E1%BB%95+T%C3%ADch+Vi%E1%BB%87t+Nam+Hay+Nh%E1%BA%A5t" },
        task: "Hoạt động: Thiết kế thẻ danh nhân Lê Quý Đôn.",
        taskUrl: "https://aseanmotbian.my.canva.site/thietkethedanhnhanh"
      },
      {
        id: "s2_1",
        type: "text_media",
        title: "2.1. Con đường quan trường",
        html: "<p>Sau khi đã đỗ đạt, Lê Quý Đôn được bổ làm quan và từng giữ nhiều chức vụ quan trọng của triều Lê - Trịnh, như: Hàn lâm thừa chỉ sung Toản tu quốc sử quán (1754); Hàn lâm viện thị giảng (1757); Đốc đồng xứ Kinh Bắc (1764); Thị thư kiêm Tư nghiệp Quốc tử Giám (1767); Tán lý quân vụ (1768); Thị phó đô ngự sử, Công bộ hữu thị lang (1769); Bồi tụng (1773); Lại bộ tả thị lang kiêm Tổng tài quốc sử quán (1775), Hiệp trấn tham tán quân cơ Trấn phủ Thuận Hóa (1776); Hiệp trấn Nghệ An (1783); Công bộ thượng thư (1784)... Sinh thời ông từng được phong tước Dĩnh Thành bá, Nghĩa Phái hầu, Dĩnh Thành hầu, đến sau khi mất còn được gia tặng Dĩnh Quận công.</p>",
        media: { type: "image", src: "https://drive.google.com/thumbnail?id=13T3xeKB3ZOfmoKGZRKb53Bsvfdkzdcwd&sz=w1000", url: "https://drive.google.com/file/d/13T3xeKB3ZOfmoKGZRKb53Bsvfdkzdcwd/view?usp=drive_link" }
      },
      {
        id: "s2_2",
        type: "text_media",
        title: "2.2. Đi sứ Trung Quốc",
        html: "<p>Trong thời gian đi sứ Trung Quốc (1760-1762), Lê Quý Đôn làm Giáp phó sứ đi sứ Trung Quốc. Trong quá trình đi sứ, ông gặp gỡ các sứ thần, tiếp xúc với nhiều trí thức nổi tiếng, bàn luận với họ những vấn đề sử học, triết học... Học vấn sâu rộng của ông đã được các học giả rất khâm phục. Ông có dịp đọc nhiều sách, trong đó có sách của phương Tây nói về địa lý thế giới, về ngôn ngữ học, thủy văn học... Ông đã soạn Bắc sứ thông lục gồm 4 quyển chép hết sức tường tận mọi sự việc, văn từ và hành trình đi sứ.</p>",
        media: { type: "image", src: "https://drive.google.com/thumbnail?id=1_iiRc-tIyZBLQQe7XV1_v_FlG3U4giBR&sz=w1000", url: "https://drive.google.com/file/d/1_iiRc-tIyZBLQQe7XV1_v_FlG3U4giBR/view?usp=drive_link" }
      },
      {
        id: "s3",
        type: "complex",
        title: "3. Những đóng góp nổi bật",
        blocks: [
          {
            type: "text_media",
            title: "Chính trị & Ngoại giao",
            html: "<p>Chủ trương 'khoan dữ điều hòa', dùng luật pháp nghiêm minh nhưng đề cao đức trị. Khi đi sứ, ông soạn Bắc sứ thông lục, tiếp xúc với tri thức phương Tây với kiến giải độc đáo.</p>"
          },
          {
            type: "text_media",
            title: "Kinh tế - Nông học",
            html: "<p>Tác giả Vân đài loại ngữ. Nhấn mạnh Tứ bất: 'Phi nông bất ổn, phi công bất phú, phi thương bất hoạt, phi trí bất hưng'.</p>"
          },
          {
            type: "text_media",
            title: "Sử học & Văn học",
            html: "<p>Bộ Phủ biên tạp lục, Đại Việt thông sử, Toàn Việt thi lục... Phương pháp sử học cực kỳ chi tiết: 'Phép làm sử là nhặt đủ không bỏ sót.</p>"
          }
        ]
      },
      {
        id: "s4",
        type: "text_media",
        title: "4. Sự nghiệp – hoạt động",
        html: "<p>Sơ đồ tư duy trình bày trực quan các trụ cột cống hiến tri thức và chặng đường làm quan của nhà bác học Lê Quý Đôn.</p>",
        media: { type: "image", src: "https://drive.google.com/thumbnail?id=1j8KDwzyc9yCHM8zXhrZhxlr-yyuFPGut&sz=w1000", url: "https://drive.google.com/file/d/1j8KDwzyc9yCHM8zXhrZhxlr-yyuFPGut/view?usp=drive_link" },
        task: "Vẽ sơ đồ tư duy tóm tắt đóng góp tiêu biểu và sự nghiệp của Lê Quý Đôn.",
        taskUrl: "https://aseanmotbian.my.canva.site/vesodotuduy"
      },
      {
        id: "s5",
        type: "text_media",
        title: "5. Lịch sử vinh danh",
        html: "<p>Ngày 31/10/2025, UNESCO chính thức nghị quyết vinh danh và kỷ niệm 300 năm ngày sinh danh nhân Lê Quý Đôn (1726-2026). Khu lưu niệm ở Hưng Hà - Thái Bình được xếp hạng di tích quốc gia. Rất nhiều trường học lớn trên cả nước và tượng đài luôn nhắc nhở về người thầy mẫu mực.</p>",
        media: { type: "image", src: "https://drive.google.com/thumbnail?id=1viFgPhlpcrwU5_aEhBIsifLfQwvLNW-y&sz=w1000", url: "https://drive.google.com/file/d/1viFgPhlpcrwU5_aEhBIsifLfQwvLNW-y/view?usp=drive_link" }
      },
      {
        id: "s6",
        type: "game",
        title: "6. Trò chơi Trắc nghiệm",
        html: "<p>Kiểm tra kiến thức qua bộ câu trắc nghiệm trên Canva</p>",
        taskUrl: "https://aseanmotbian.my.canva.site/timhieudanhnhanlequydon"
      },
      {
        id: "s7",
        type: "quiz",
        title: "7. Trắc nghiệm đúng/sai",
        taskUrl: "https://aseanmotbian.my.canva.site/tracnghiemdungsailequydon",
        questions: [
          { q: "Suốt cuộc đời, Lê Quý Đôn có hai hoài bão lớn là thực thi cải cách chính trị và đọc viết sách.", a: "Đ" },
          { q: "Một trong hoài bão của ông là thiết kế pháp chế nhằm làm cho nước giàu dân mạnh.", a: "Đ" },
          { q: "Lê Quý Đôn chỉ chú trọng đường làm quan mà ngó lơ học thuật kinh viện.", a: "S" },
          { q: "Triều đình lúc bấy giờ đã vô cùng vinh danh và sẵn lòng cấp cho ông chức quan Tể tướng.", a: "S" },
          { q: "Kho tàng di sản sách chữ Hán và Nôm của ông bao trùm đa dạng mọi lĩnh vực.", a: "Đ" }
        ]
      }
    ]
  }
];

// ─── MÔ HÌNH 3D CỦA TƯỢNG DANH NHÂN ─────────────────────────────────────
// Mỗi danh nhân có thể có:
//   sketchfab: bản quét 3D công khai trên Sketchfab, nhúng bằng iframe (phải ghi nguồn tác giả).
//   glb:       đường dẫn tới file .glb trong thư mục models/ (bản tự quét hoặc tạo bằng AI).
// Thứ tự ưu tiên: trang chi tiết dùng sketchfab → glb → tượng mô phỏng bằng code.
// Bảo tàng 3D dùng glb → tượng mô phỏng; nếu có sketchfab thì hiện nút "Xem bản quét 3D".
// Khi có file .glb mới: chép vào website/models/ rồi điền đường dẫn vào trường glb bên dưới.
const statueModels = {
  "chu-van-an":        { glb: null },
  "nguyen-trai":       {
    glb: null,
    sketchfab: {
      uid: "d8f7972a369143fd8161a36cda61ba2e",
      title: "Tượng 3D Nguyễn Trãi (Đền Xương Giang)",
      author: "3D Master Co.,Ltd",
      authorUrl: "https://sketchfab.com/congtytnhh3dmaster"
    }
  },
  "le-huu-trac":       { glb: null },
  "le-quy-don":        { glb: null },
  "nguyen-du":         { glb: null },
  "ho-xuan-huong":     { glb: null },
  "nguyen-dinh-chieu": {
    glb: null,
    sketchfab: {
      uid: "be5c9b4355964a7c92a778208a8123d8",
      title: "Tượng gỗ Nguyễn Đình Chiểu",
      author: "Bảo tàng Bến Tre",
      authorUrl: "https://sketchfab.com/baotangbentre"
    }
  },
  "ho-chi-minh":       {
    glb: null,
    sketchfab: {
      uid: "4e50e876e28b4a25883bf66816f9ea96",
      title: "Tượng Bác Hồ tại Quốc Học Huế",
      author: "huequochoc",
      authorUrl: "https://sketchfab.com/huequochoc"
    }
  }
};

danhNhanData.forEach((p) => {
  p.model3d = statueModels[p.id] || null;
});
