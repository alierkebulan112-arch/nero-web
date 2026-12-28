import type { Dictionary } from "./en";

const vi: Dictionary = {
  tagline: "Tác nhân AI cho Windows",
  ui: {
    language: "Ngôn ngữ",
    skip: "Chuyển đến nội dung",
    menu: "Mở menu",
    close: "Đóng",
    pause: "Tạm dừng video",
    play: "Phát video",
  },
  nav: {
    how: "Cách hoạt động",
    safety: "An toàn",
    pricing: "Giá",
    about: "Về chúng tôi",
    faq: "Câu hỏi",
  },
  actions: {
    download: "Tải Nero",
    send: "Gửi liên kết sang máy tính của tôi",
    seeHow: "Xem cách hoạt động",
  },
  hero: {
    titleA: "Nêu mục tiêu.",
    titleB: "Nero hoàn thành.",
    body: "Tác nhân AI cho máy tính Windows của bạn. Nero làm việc với tệp, ứng dụng và mã nguồn của bạn, và hỏi trước mỗi thao tác có rủi ro.",
    film: "Bản trình diễn dựng sẵn, đã tăng tốc. Kết quả phụ thuộc vào mô hình AI bạn chọn.",
  },
  examples: {
    label: "Bạn có thể nhờ những gì",
    items: [
      ["Làm bài thuyết trình", "Nêu chủ đề. Nero viết các trang chiếu và đưa cho bạn một tệp PowerPoint thật."],
      ["Sửa lỗi", "Nero tìm ra dòng sai, cho bạn xem thay đổi và chạy kiểm tra."],
      ["Giải thích nội dung trên màn hình", "Chọn một đoạn chữ rồi nhấn Alt+G. Nero giải thích, dịch hoặc rút gọn ngay tại chỗ."],
    ],
  },
  how: {
    label: "Cách hoạt động",
    title: "Bạn yêu cầu, Nero làm, bạn quyết định",
    items: [
      ["Nói điều bạn cần", "Viết như khi nói với đồng nghiệp. Không có lệnh nào phải học."],
      ["Xem kế hoạch trước", "Nero chia công việc thành các bước và cho biết đang làm bước nào."],
      ["Tự duyệt phần có rủi ro", "Xóa, gửi, cài đặt và lệnh terminal đều chờ bạn bấm đồng ý. Stop hoặc Esc dừng công việc ngay lập tức."],
      ["Kiểm tra hoặc hoàn tác", "Nero lưu một điểm khôi phục trước khi sửa tệp, rồi kiểm tra kết quả. Chỉ một bước là quay lại như cũ."],
    ],
  },
  code: {
    title: "Tệp, mã và tác nhân trong một cửa sổ",
    body: "Nero Code mở dự án của bạn, đọc, sửa đúng những dòng cần sửa và chạy lệnh. Trang bạn đang làm nằm ngay bên cạnh khung trò chuyện.",
    points: [
      ["Danh sách tệp", "Toàn bộ dự án trước mắt, tệp nào cũng chỉ cách một cú nhấp."],
      ["Trình soạn thảo", "Mọi dòng tác nhân đã sửa đều được đánh dấu."],
      ["Terminal", "Nero hỏi trước khi chạy lệnh."],
      ["Kết quả", "Xem trang đã hoàn thành trong cùng cửa sổ."],
    ],
    cli: ["Dùng được trong mọi terminal", "Gõ nero trong VS Code hoặc bất kỳ terminal nào, tác nhân sẽ bắt đầu ngay trong thư mục bạn đang mở."],
    connect: ["Cùng các dịch vụ bạn dùng", "Kết nối GitHub, Notion, Slack, cơ sở dữ liệu và máy chủ MCP của riêng bạn."],
  },
  browser: {
    title: "Trình duyệt Windows dựa trên Chromium",
    body: "Nero Browser dùng cùng nhân với Chrome và Edge, nên các trang quen thuộc vẫn mở như thường. Đây là ứng dụng riêng, được cài cùng với Nero AI.",
  },
  safety: {
    title: "Dữ liệu của bạn đi đâu",
    items: [
      ["Mô hình trên máy", "Với Ollama, mọi thứ được xử lý ngay trên máy tính của bạn."],
      ["Mô hình trực tuyến", "Yêu cầu chỉ được gửi đến nhà cung cấp bạn chọn, và chỉ sau khi bạn thêm khóa."],
      ["Mật khẩu và khóa", "Khóa SSH, tệp thông tin đăng nhập và ô mật khẩu đều đóng với tác nhân."],
      ["Cách ly", "Nếu muốn, bạn có thể cho lệnh chạy trong môi trường cách ly: không có mạng và chỉ trong thư mục dự án."],
    ],
  },
  setup: {
    title: "Bắt đầu với ba bước",
    steps: [
      ["Tải về và cài đặt", "Nero và Nero Browser nằm trong cùng một bộ cài cho Windows."],
      ["Kết nối mô hình", "Cài Ollama và tải một mô hình, hoặc dán khóa API của riêng bạn."],
      ["Giao việc", "Mở Chat hoặc Agent và viết điều bạn cần."],
    ],
    note: "Mô hình AI không nằm trong bộ cài. Nhà cung cấp trực tuyến có thể tính phí cho mô hình của họ.",
    youtube: "Xem Nero làm việc trên YouTube",
  },
  pricing: {
    title: "Bắt đầu miễn phí",
    soonBody: "Hiện tại Nero miễn phí. Gói Pro sẽ sớm mở.",
    freePoints: ["Trò chuyện, tác nhân và widget", "Mô hình trên máy hoặc khóa API của riêng bạn", "Nero Browser được cài kèm"],
    proPoints: ["Mọi thứ trong Free", "Nero Code: trình soạn thảo (IDE) và terminal", "Bạn ủng hộ việc phát triển Nero"],
    per: "mỗi tháng",
    soon: "Sắp ra mắt",
    soonNote: "Chưa mở thanh toán cho Pro. Khi mở, bạn sẽ trả qua Kaspi; không có khoản nào tự động bị trừ.",
    soonAnswer:
      "Có, hiện tại Nero được tải và dùng miễn phí. Gói Pro giá {price} mỗi tháng sẽ sớm ra mắt. Mô hình AI và API của bên thứ ba có thể có chi phí riêng.",
  },
  about: {
    title: "Chúng tôi xây dựng một tác nhân làm việc trên máy tính của bạn",
    body: "Nero không chỉ trả lời: Nero làm việc với tệp, terminal và ứng dụng, và hỏi trước khi làm điều có rủi ro. Giao diện có tiếng Kazakh, tiếng Nga và tiếng Anh.",
    cards: [
      ["Mục tiêu", "Một trợ thủ mà ai cũng có thể giao việc bằng ngôn ngữ của mình và nhận lại kết quả hoàn chỉnh."],
      ["Mô hình kinh doanh", "Việc tải về và các tính năng chính là miễn phí. Gói Pro giá {price} mỗi tháng."],
      ["Hiện tại", "Bản demo Nero 1.0.0 cho Windows có thể tải ngay trên trang này."],
      ["Tiếp theo", "Mô hình dùng được ngay sau khi đăng nhập mà không cần khóa, tài liệu văn phòng và phiên bản web."],
    ],
    team: "Đội ngũ",
    founder: "Nhà sáng lập",
    contact: "Liên hệ",
  },
  faq: {
    title: "Hỏi và đáp",
    free: "Nero có miễn phí không?",
    terminal: ["Tôi có thể dùng trong terminal không?", "Có. Sau khi cài đặt, mở terminal mới hoặc cửa sổ VS Code mới rồi gõ nero."],
    items: [
      ["Không có internet có dùng được không?", "Có, với mô hình trên máy trong Ollama. Tìm kiếm web và mô hình trực tuyến cần có kết nối."],
      ["Mô hình AI có đi kèm không?", "Không. Hãy cài Ollama và tải một mô hình, hoặc kết nối nhà cung cấp trực tuyến bằng khóa của bạn."],
      ["Cần Windows nào?", "Windows 10 hoặc 11 bản 64-bit. Hiện chưa có bản cho Mac hoặc Linux."],
      [
        "Vì sao Windows hiện cảnh báo khi cài đặt?",
        "Bộ cài chưa có chữ ký số nên Windows chưa nhận ra. Chỉ tải từ trang này hoặc trang GitHub của chúng tôi, rồi so mã SHA-256 với mã được công bố ở đó.",
      ],
      [
        "Nero có thể tự làm khi tôi chưa cho phép không?",
        "Theo mặc định, Nero hỏi trước khi xóa, gửi, cài đặt và chạy lệnh terminal. Ngoài ra còn có công tắc Auto-approve mà chỉ bạn mới bật được.",
      ],
      ["Có những ngôn ngữ nào?", "Trang này có 27 ngôn ngữ. Giao diện của Nero 1.0.0 có tiếng Kazakh, tiếng Nga và tiếng Anh."],
      ["Khóa API của tôi được lưu ở đâu?", "Trên máy tính của bạn, tách riêng khỏi phần cài đặt trò chuyện."],
    ],
  },
  final: "Giao cho Nero việc đầu tiên",
  footer: {
    follow: "Theo dõi chúng tôi",
    privacy: "Quyền riêng tư",
  },
  privacy: {
    app: "Trong Nero: với mô hình trên máy, mọi thứ được xử lý trên máy tính của bạn. Tìm kiếm web và mô hình trực tuyến chỉ hoạt động sau khi bạn bật chúng. Khóa API được lưu tách riêng khỏi phần cài đặt trò chuyện.",
    site: "Trên trang này: không có công cụ phân tích và không có quảng cáo. Ngôn ngữ bạn chọn được lưu trong trình duyệt, còn phông chữ được tải từ Google Fonts.",
  },
  alt: {
    film: "Phim ngắn: Nero làm trang web cho tiệm hoa, chuẩn bị trang chiếu, sửa lỗi và chụp màn hình",
    slides: "Các trang chiếu kế hoạch kinh doanh của tiệm hoa do Nero làm",
    fix: "Một lần sửa mã trong Nero: bỏ một dòng, thêm một dòng, kiểm tra đã đạt",
    explain: "Bảng Nero giải thích một dòng được chọn trong báo cáo quý",
    goal: "Yêu cầu viết cho Nero: làm trang web cho tiệm hoa của tôi",
    plan: "Kế hoạch làm trang web của Nero gồm bốn bước",
    approval: "Nero xin phép điều khiển máy tính, có nút Approve và Reject",
    checks: "Một tệp đã sửa và một lần kiểm tra đạt trong Nero",
    window: "Cửa sổ Nero Code: khung trò chuyện, trang web quán cà phê đã xong và danh sách tệp",
    cli: "Nero trong terminal tắt tiếng máy tính xách tay theo yêu cầu",
    browser: "Thẻ mới trong Nero Browser",
  },
};

export default vi;
