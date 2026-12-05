import { scenarioText } from '@/locales/scenarios'

export const vi = {
  common: {
    languages: { vi: 'Tiếng Việt', en: 'English' },
    chooseLanguage: 'Chọn ngôn ngữ',
    lab: 'Phòng thí nghiệm',
    backToHome: 'Về trang chủ',
    backToLab: 'Về phòng thí nghiệm',
    loadingLesson: 'Đang mở bài học…',
    lessonNotFound: 'Không tìm thấy bài học này.',
    serverUnavailable: 'Chưa kết nối được máy chủ. Hãy kiểm tra backend đã chạy ở cổng 8000 rồi tải lại trang.',
    serverError: 'Máy chủ đang chạy nhưng gặp lỗi khi tải dữ liệu. Hãy xem log của backend rồi tải lại trang.',
    noModels: 'Bài học này chưa có mô hình 3D.',
    labUnavailable: 'Mô hình “{{name}}” chưa có trên giao diện.',
    lessonLabel: 'Lớp {{grade}}, bài {{lessonNo}}: {{title}}',
    webglUnavailable:
      'Không hiển thị được mô hình 3D vì trình duyệt chưa bật WebGL. Hãy bật tăng tốc phần cứng trong cài đặt trình duyệt rồi tải lại trang.',
    emptyModelPath: 'Thêm đường dẫn mô hình vào URL, ví dụ /models/biology/heart.glb',
  },
  nav: {
    main: 'Điều hướng chính',
    home: 'ViLab 3D, về đầu trang',
    openMenu: 'Mở menu điều hướng',
    subjects: 'Môn học',
    roadmap: 'Lộ trình',
    howItWorks: 'Cách học',
  },
  footer: {
    madeBy: 'Dự án được phát triển bởi Phoebe Le.',
  },
  subjects: {
    physics: {
      name: 'Vật lý',
      modelName: 'con lắc đơn',
      tagline: 'Lực, năng lượng, ánh sáng, điện và từ: những thứ quan sát được thì đo được.',
      description:
        'Mỗi mô phỏng có thanh trượt để đổi thông số như độ dài dây, khối lượng hay hiệu điện thế, kèm đồ thị cập nhật ngay khi vật chuyển động.',
      simulations: [
        'Con lắc đơn và sự chuyển hóa cơ năng',
        'Đường đi của ánh sáng qua gương, lăng kính, thấu kính',
        'Mạch điện và định luật Ohm',
        'Hệ Mặt Trời và các pha của Mặt Trăng',
      ],
    },
    chemistry: {
      name: 'Hóa học',
      modelName: 'bình tam giác và phân tử nước',
      tagline: 'Từ nguyên tử đến phản ứng: nhìn thấy những gì mắt thường không thấy.',
      description:
        'Xoay phân tử ở mọi góc, ghép nguyên tử thành chất, và thử những phản ứng không đủ an toàn để làm thật trên lớp.',
      simulations: [
        'Mô hình nguyên tử Rutherford – Bohr',
        'Phân tử và liên kết hóa học trong không gian 3D',
        'Phản ứng hóa học và định luật bảo toàn khối lượng',
        'Thang pH với acid, base và muối',
      ],
    },
    biology: {
      name: 'Sinh học',
      modelName: 'chuỗi xoắn kép DNA',
      tagline: 'Tế bào, cơ thể người và di truyền: mở từng lớp ra để học.',
      description:
        'Phóng to từ cơ thể xuống tế bào, tách từng hệ cơ quan, và theo dõi DNA nhân đôi theo từng bước.',
      simulations: [
        'Cấu tạo tế bào động vật và tế bào thực vật',
        'Quang hợp và hô hấp tế bào',
        'Các hệ cơ quan trong cơ thể người',
        'DNA, nhiễm sắc thể và quy luật di truyền Mendel',
      ],
    },
  },
  hero: {
    status: 'Bản xem trước, dự án đang phát triển',
    title: 'Phòng thí nghiệm 3D cho môn Khoa học tự nhiên',
    intro:
      'ViLab 3D đang xây dựng các bài mô phỏng Vật lý, Hóa học và Sinh học theo chương trình KHTN lớp 6 đến lớp 9, bắt đầu từ ba mô hình trên bàn thí nghiệm này.',
    viewAll: 'Tất cả',
    chooseStation: 'Chọn bàn thí nghiệm để xem',
    overview:
      'Bàn bên trái là <physics>con lắc đơn</physics> của Vật lý, bàn giữa là <chemistry>bình tam giác</chemistry> của Hóa học, bàn bên phải là <biology>chuỗi DNA</biology> của Sinh học.',
    dragHint: 'Kéo để xoay phòng thí nghiệm, bấm vào tên một bàn để đến gần.',
    ctaRoadmap: 'Xem lộ trình theo lớp',
    ctaSubjects: 'Đọc về từng môn',
    sceneLoading: 'Đang dựng phòng thí nghiệm…',
    sceneLabel: 'Mô hình 3D phòng thí nghiệm với ba bàn: Vật lý, Hóa học, Sinh học',
  },
  subjectsSection: {
    title: 'Ba phân môn, chung một phòng thí nghiệm',
    intro:
      'Theo Chương trình GDPT 2018, Vật lý, Hóa học và Sinh học ở cấp THCS được dạy chung trong môn Khoa học tự nhiên. ViLab 3D giữ đúng cách chia đó: mỗi phân môn một bàn thí nghiệm, cùng một cách thao tác.',
    grades: 'Lớp 6 đến lớp 9',
    viewModel: 'Xem {{model}} trong mô hình 3D',
    inProgress: 'Bài mô phỏng đang làm',
  },
  roadmap: {
    title: 'Lộ trình theo khối lớp',
    intro:
      'Các chủ đề dự kiến làm mô phỏng, bám theo Chương trình GDPT 2018 môn Khoa học tự nhiên. Thứ tự có thể thay đổi trong quá trình phát triển.',
    grade: 'Lớp {{grade}}',
    topics: {
      grade6: {
        physics: [
          'Lực và biểu diễn lực',
          'Lực ma sát',
          'Khối lượng và trọng lượng',
          'Biến dạng của lò xo',
          'Năng lượng và sự chuyển hóa năng lượng',
          'Chuyển động nhìn thấy của Mặt Trời, Mặt Trăng',
          'Hệ Mặt Trời và Ngân Hà',
        ],
        chemistry: [
          'Các thể của chất và sự chuyển thể',
          'Oxygen và không khí',
          'Vật liệu, nhiên liệu, nguyên liệu',
          'Hỗn hợp, dung dịch và cách tách chất',
        ],
        biology: [
          'Kính lúp và kính hiển vi quang học',
          'Tế bào – đơn vị cơ sở của sự sống',
          'Từ tế bào đến cơ thể',
          'Virus và vi khuẩn',
          'Nguyên sinh vật và nấm',
          'Đa dạng thực vật và động vật',
        ],
      },
      grade7: {
        physics: [
          'Tốc độ và đồ thị quãng đường – thời gian',
          'Sóng âm, độ cao và độ to của âm',
          'Phản xạ ánh sáng và ảnh qua gương phẳng',
          'Nam châm và từ trường',
          'Từ trường Trái Đất',
        ],
        chemistry: [
          'Nguyên tử và mô hình nguyên tử',
          'Nguyên tố hóa học',
          'Sơ lược bảng tuần hoàn',
          'Phân tử, đơn chất và hợp chất',
          'Liên kết ion và liên kết cộng hóa trị',
          'Hóa trị và công thức hóa học',
        ],
        biology: [
          'Quang hợp ở thực vật',
          'Hô hấp tế bào',
          'Trao đổi khí, nước và chất dinh dưỡng',
          'Cảm ứng ở sinh vật',
          'Sinh trưởng, phát triển và sinh sản',
        ],
      },
      grade8: {
        physics: [
          'Khối lượng riêng',
          'Áp suất chất lỏng và áp suất khí quyển',
          'Lực đẩy Archimedes',
          'Moment lực và đòn bẩy',
          'Mạch điện và tác dụng của dòng điện',
          'Truyền nhiệt và sự nở vì nhiệt',
        ],
        chemistry: [
          'Phản ứng hóa học và định luật bảo toàn khối lượng',
          'Mol và tỉ khối chất khí',
          'Nồng độ dung dịch',
          'Tốc độ phản ứng và chất xúc tác',
          'Acid, base và thang pH',
          'Oxide, muối và phân bón hóa học',
        ],
        biology: [
          'Hệ vận động',
          'Hệ tiêu hóa',
          'Máu và hệ tuần hoàn',
          'Hệ hô hấp và hệ bài tiết',
          'Hệ thần kinh và các giác quan',
          'Hệ sinh thái và cân bằng tự nhiên',
        ],
      },
      grade9: {
        physics: [
          'Động năng, thế năng và cơ năng',
          'Công và công suất',
          'Khúc xạ ánh sáng và lăng kính',
          'Thấu kính và kính lúp',
          'Định luật Ohm và điện trở',
          'Cảm ứng điện từ và dòng điện xoay chiều',
        ],
        chemistry: [
          'Kim loại và dãy hoạt động hóa học',
          'Phi kim',
          'Hydrocarbon: alkane và alkene',
          'Ethylic alcohol và acetic acid',
          'Lipid, carbohydrate và protein',
          'Polymer',
        ],
        biology: [
          'Gene và DNA',
          'Nhiễm sắc thể',
          'Phiên mã và dịch mã',
          'Quy luật di truyền Mendel',
          'Đột biến',
          'Tiến hóa và chọn lọc tự nhiên',
        ],
      },
    },
  },
  lessonFlow: {
    title: 'Một bài mô phỏng gồm ba bước',
    steps: [
      {
        title: 'Đọc câu hỏi mở đầu',
        body: 'Mỗi bài bắt đầu bằng một câu hỏi gắn với bài trên lớp, ví dụ: khi con lắc đi xuống, thế năng của nó chuyển thành gì?',
      },
      {
        title: 'Thay đổi thông số',
        body: 'Kéo thanh trượt để đổi độ dài dây, khối lượng, nồng độ hay nhiệt độ, rồi quan sát mô hình 3D thay đổi ngay.',
      },
      {
        title: 'Ghi lại kết quả',
        body: 'Điền số liệu vào bảng như trong vở thí nghiệm, sau đó trả lời câu hỏi cuối bài để tự kiểm tra.',
      },
    ],
  },
  labIndex: {
    title: 'Phòng thí nghiệm',
    intro: 'Các bài học đã có mô hình 3D. Chọn một bài để mở mô hình và tự thay đổi thông số.',
    loading: 'Đang tải danh sách bài học…',
    grade: 'Lớp {{grade}}',
    lessonCount: '({{count}} bài)',
    lessonNumber: 'Bài {{number}}.',
  },
  engines: {
    model: {
      selected: 'Bộ phận đang chọn',
      none: 'Chưa chọn',
      hint: 'Bấm vào một bộ phận trên mô hình hoặc trong danh sách. Kéo để xoay, cuộn hoặc chụm hai ngón để phóng to.',
      explode: 'Tách các bộ phận',
      isolate: 'Làm mờ các bộ phận khác khi đang chọn',
      parts: 'Các bộ phận',
      credit: 'Mô hình: {{credit}}',
    },
    structure: {
      showSymbols: 'Hiện kí hiệu nguyên tố',
      element: 'Nguyên tố',
      atomCount: 'Số nguyên tử',
      bondCount: 'Số liên kết',
      bondCountWithValence: 'Số liên kết (hoá trị)',
      bondHint:
        'Mỗi que nối là một liên kết; liên kết đôi và ba vẽ bằng hai, ba que song song. Kéo khung 3D để xoay cấu trúc.',
      loading: 'Đang dựng cấu trúc…',
      failed: 'Không mở được cấu trúc này.',
    },
    simulation: {
      presets: 'Trường hợp',
      parameters: 'Thông số',
      readouts: 'Kết quả',
      chart: 'Đồ thị theo thời gian',
      play: 'Chạy',
      pause: 'Tạm dừng',
      reset: 'Làm lại',
      time: 'Thời gian',
    },
    timeline: {
      stages: 'Các giai đoạn',
      play: 'Phát',
      pause: 'Tạm dừng',
      replay: 'Phát lại',
      progress: 'Tiến độ',
    },
  },
  chat: {
    tabs: { lab: 'Thí nghiệm', assistant: 'Hỏi trợ giảng AI' },
    title: 'Trợ giảng AI',
    loading: 'Đang mở trợ giảng…',
    disclaimer: 'AI có thể trả lời sai. Hãy đối chiếu với sách giáo khoa hoặc hỏi thầy cô.',
    greeting:
      'Chào em! Em muốn hỏi gì về bài này? Ví dụ: hỏi về một bộ phận trên mô hình, vì sao mô phỏng lại thay đổi như vậy, hoặc nhờ gợi ý cách làm một bài tập.',
    placeholder: 'Nhập câu hỏi, Enter để gửi',
    inputLabel: 'Câu hỏi cho trợ giảng AI',
    send: 'Gửi',
    stop: 'Dừng',
    thinking: 'Trợ giảng đang trả lời…',
    sources: 'Nguồn tham khảo',
    showSolution: 'Xem lời giải',
    solutionRequest: 'Cho em xem lời giải đầy đủ.',
    retry: 'Thử lại',
    errors: {
      llmUnavailable: 'Chưa kết nối được máy chủ AI. Hãy kiểm tra Ollama đã chạy rồi thử lại.',
      modelMissing: 'Máy chủ AI đang chạy nhưng chưa có model {{model}}. Hãy tải model (ollama pull) rồi thử lại.',
      messageTooLong: 'Câu hỏi dài quá, em hãy rút gọn còn dưới {{max}} kí tự.',
      emptyReply: 'Trợ giảng chưa trả lời được câu này. Em thử hỏi lại theo cách khác nhé.',
      interrupted: 'Câu trả lời bị ngắt giữa chừng. Hãy thử lại.',
      network: 'Chưa kết nối được máy chủ. Hãy kiểm tra mạng rồi thử lại.',
      generic: 'Trợ giảng gặp lỗi khi trả lời. Hãy thử lại.',
    },
  },
  scenarios: scenarioText.vi,
}

export type Translation = typeof vi
