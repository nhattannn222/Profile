/**
 * Portfolio content — Nguyễn Hoàng Nhật Tân
 * Biên soạn từ các dự án/đồ án thực tế trong quá trình học tập.
 * Không chứa điểm số / GPA — nội dung tập trung vào năng lực và bằng chứng thực tế.
 */
window.PORTFOLIO_DATA = {

  identity: {
    name: 'Nguyễn Hoàng Nhật Tân',
    roles: ['Front-end Developer', 'Data & AI Enthusiast', 'Người thích xây sản phẩm thật'],
    intro: 'Sinh viên Công nghệ Thông tin tại Đại học Bình Dương, tập trung phát triển web front-end và khám phá khoa học dữ liệu. Tôi thích biến những vấn đề thực tế thành sản phẩm hoạt động được — có giao diện dùng thật, dữ liệu thật và kết quả đo lường được, thay vì chỉ dừng ở lý thuyết.'
  },

  about: {
    paragraphs: [
      'Tôi bắt đầu với lập trình web, nhưng dần bị cuốn vào câu hỏi "làm sao để biến dữ liệu thành quyết định" — đó là lý do phần lớn các sản phẩm gần đây của tôi kết hợp giữa giao diện người dùng và một lớp phân tích/dự đoán phía sau.',
      'Tôi thích những vấn đề có thể chạm vào được: một quán ăn nhỏ muốn biết vì sao khách không quay lại, một hệ thống cần nhận diện biển số xe trong thời gian thực, một hạ tầng cần chịu tải mà không sập. Tôi học tốt nhất bằng cách tự xây một phiên bản hoạt động được, rồi tinh chỉnh dựa trên kết quả thực tế.',
      'Tôi đang hướng tới vai trò Front-end / Full-stack Developer, với thế mạnh bổ sung ở phân tích dữ liệu và tư duy hệ thống — vị trí mà tôi có thể vừa xây giao diện tốt, vừa hiểu được dữ liệu đứng sau nó.'
    ],
    focus: [
      { label: 'Đang tập trung', value: 'Web Development · Data Science' },
      { label: 'Quan tâm', value: 'Machine Learning, Cloud, sản phẩm hướng dữ liệu' },
      { label: 'Cách làm việc', value: 'Xây bản chạy được trước, tối ưu sau' }
    ]
  },

  skills: {
    technical: [
      {
        title: 'Web Development',
        desc: 'Xây dựng giao diện responsive và ứng dụng full-stack, từ thiết kế UI đến API và cơ sở dữ liệu.',
        tags: ['React', 'JavaScript', 'Node.js / Express', 'MySQL', 'Tailwind CSS', 'REST API']
      },
      {
        title: 'Data & AI',
        desc: 'Thực hành quy trình dữ liệu đầy đủ: thu thập, xử lý, trực quan hóa và xây dựng mô hình dự đoán.',
        tags: ['Python', 'Pandas / Scikit-learn', 'YOLOv8', 'Apache Spark', 'Tableau', 'Logistic Regression']
      },
      {
        title: 'Cloud & DevOps',
        desc: 'Thiết kế hạ tầng mạng cloud, container hóa và tự động hóa kiểm thử / triển khai.',
        tags: ['AWS (VPC, EC2, ECS)', 'Docker', 'GitHub Actions', 'CI/CD']
      },
      {
        title: 'Mobile & Systems',
        desc: 'Phát triển ứng dụng di động đa nền tảng và ứng dụng desktop hướng đối tượng.',
        tags: ['Flutter / Dart', 'Firebase', 'C# / .NET', 'Unity']
      }
    ],
    professional: [
      { title: 'Nghiên cứu & Phân tích', desc: 'Đọc hiểu vấn đề, thu thập dữ liệu/tài liệu và rút ra insight có căn cứ trước khi bắt tay xây dựng.' },
      { title: 'Giải quyết vấn đề', desc: 'Chia nhỏ vấn đề phức tạp thành các bước triển khai được, ưu tiên có bản chạy được sớm.' },
      { title: 'Làm việc nhóm', desc: 'Đã tham gia nhiều dự án nhóm 2–4 người, quen với phân chia công việc và tích hợp phần việc của nhiều người.' },
      { title: 'Trình bày & Tài liệu hóa', desc: 'Quen viết báo cáo kỹ thuật và trình bày quy trình, kết quả một cách rõ ràng, có cấu trúc.' }
    ]
  },

  /* ============ FEATURED CASE STUDIES ============ */
  featured: [
    {
      id: 'ds-quan-com',
      title: 'Phân tích & Dự báo Hành vi Khách hàng cho Quán ăn',
      category: 'Data Analytics · Product',
      isGroup: false,
      team: [],
      cover: 'assets/img/ds-quan-com/cover.jpg',
      coverAlt: 'Dashboard phân tích dữ liệu khách hàng quán ăn với biểu đồ và bảng dữ liệu',
      summary: 'Xây dựng một hệ thống phân tích và dự báo hoàn chỉnh cho mô hình kinh doanh quán ăn nhỏ — từ khảo sát khách hàng đến dashboard dự đoán khả năng quay lại.',
      problem: 'Phần lớn quán ăn nhỏ ra quyết định (thực đơn, dịch vụ, giữ chân khách) dựa trên cảm tính của chủ quán, không có dữ liệu hỗ trợ, dẫn đến khó dự đoán và cải thiện trải nghiệm khách hàng một cách có căn cứ.',
      approach: 'Tôi xây dựng một quy trình khoa học dữ liệu đầy đủ: thiết kế khảo sát thu thập phản hồi khách hàng, làm sạch và chuẩn hóa dữ liệu, sau đó tự cài đặt một mô hình Hồi quy Logistic bằng JavaScript để dự đoán xác suất khách quay lại, kết hợp kỹ thuật Trung bình động (Moving Average) để dự báo xu hướng ngắn hạn.',
      role: 'Dự án cá nhân — tôi thực hiện toàn bộ: thiết kế khảo sát, xử lý dữ liệu, xây dựng mô hình dự đoán và phát triển giao diện dashboard.',
      tools: ['JavaScript', 'ReactJS', 'Material-UI', 'Chart.js', 'Logistic Regression', 'Moving Average'],
      process: [
        'Thu thập dữ liệu khảo sát từ 552 khách hàng thực tế qua Google Forms',
        'Làm sạch, chuẩn hóa và lựa chọn đặc trưng cho mô hình',
        'Tự cài đặt và huấn luyện mô hình Hồi quy Logistic bằng JavaScript',
        'Xây dựng dashboard React hiển thị insight, dự đoán và dự báo xu hướng theo thời gian thực'
      ],
      result: 'Một ứng dụng dashboard tương tác hoàn chỉnh, giúp người quản lý quán theo dõi mức độ hài lòng, xác định yếu tố ảnh hưởng mạnh nhất đến việc khách quay lại, và nhận cảnh báo sớm khi xu hướng có dấu hiệu giảm.',
      learned: 'Tự cài đặt thuật toán học máy giúp tôi hiểu sâu cách nó thực sự hoạt động, thay vì chỉ gọi một thư viện có sẵn — và quan trọng hơn, tôi học được cách biến một insight dữ liệu thành công cụ mà người không rành kỹ thuật vẫn dùng được.',
      gallery: [
        { src: 'assets/img/ds-quan-com/01.jpg', caption: 'Trang mô hình dự đoán — nhập thông số để mô phỏng khả năng khách quay lại' },
        { src: 'assets/img/ds-quan-com/02.jpg', caption: 'Dự báo xu hướng ngắn hạn bằng kỹ thuật Trung bình động' },
        { src: 'assets/img/ds-quan-com/03.jpg', caption: 'Trang tổng hợp góp ý chi tiết từ khách hàng' }
      ]
    },
    {
      id: 'ai-license-plate',
      title: 'Hệ thống Nhận diện Biển số xe bằng YOLOv8',
      category: 'Computer Vision · AI',
      isGroup: false,
      team: [],
      cover: 'assets/img/ai-license-plate/cover.jpg',
      coverAlt: 'Kết quả nhận diện biển số xe máy với khung phát hiện màu xanh',
      summary: 'Huấn luyện mô hình object detection để phát hiện và đọc biển số xe máy Việt Nam từ ảnh thực tế.',
      problem: 'Việc kiểm tra, đối chiếu biển số xe thủ công — trong kiểm soát vi phạm giao thông, an ninh khu vực hay quản lý bãi đỗ xe — tốn thời gian và dễ sai sót ở quy mô lớn.',
      approach: 'Tôi huấn luyện mô hình phát hiện đối tượng YOLOv8 để khoanh vùng biển số trong ảnh, sau đó thực hiện phân đoạn ký tự (character segmentation) để nhận diện từng ký tự trên biển số.',
      role: 'Dự án cá nhân — chuẩn bị và gán nhãn dữ liệu, huấn luyện mô hình, đánh giá và tinh chỉnh kết quả.',
      tools: ['Python', 'YOLOv8'],
      process: [
        'Thu thập và gán nhãn dữ liệu ảnh biển số xe máy',
        'Huấn luyện mô hình YOLOv8 để phát hiện vùng biển số',
        'Phân đoạn và nhận diện từng ký tự trên biển số',
        'Đánh giá độ chính xác trên nhiều ảnh thử nghiệm thực tế'
      ],
      result: 'Mô hình phát hiện chính xác vị trí biển số trên nhiều xe cùng lúc với độ tin cậy cao (khoảng 99% trong các trường hợp thử nghiệm); một số trường hợp ký tự mờ/góc chụp xấu vẫn còn sai sót.',
      learned: 'Kinh nghiệm thực hành object detection trọn vẹn — từ gán nhãn dữ liệu, huấn luyện, đến việc nhận ra giới hạn thực tế của mô hình khi dữ liệu đầu vào không lý tưởng.',
      gallery: [
        { src: 'assets/img/ai-license-plate/01.jpg', caption: 'Phát hiện biển số với độ tin cậy 99% trên một xe đơn lẻ' },
        { src: 'assets/img/ai-license-plate/02.jpg', caption: 'Kết quả phân đoạn ký tự trên biển số #1' },
        { src: 'assets/img/ai-license-plate/03.jpg', caption: 'Kết quả phân đoạn ký tự trên biển số #2' }
      ]
    },
    {
      id: 'ltweb-booking',
      title: 'Website Đặt phòng Trực tuyến',
      category: 'Full-stack Web · Nhóm 3 người',
      isGroup: true,
      team: ['Nguyễn Long Thiên Thuận', 'Nguyễn Hoàng Nhật Tân', 'Nguyễn Trọng Hiếu'],
      cover: 'assets/img/ltweb-booking/cover.jpg',
      coverAlt: 'Trang chủ website đặt phòng trực tuyến kiểu Airbnb',
      summary: 'Nền tảng đặt phòng trực tuyến đầy đủ vòng đời: tìm kiếm, xem chi tiết, đặt phòng và quản trị — xây dựng theo kiến trúc full-stack thực tế.',
      problem: 'Bài toán nhóm đặt ra: xây dựng một nền tảng đặt phòng hoàn chỉnh, không chỉ giao diện tĩnh mà có backend, cơ sở dữ liệu và xác thực người dùng thật.',
      approach: 'Nhóm thiết kế kiến trúc full-stack: React cho giao diện, Node.js/Express theo mô hình MVC cho backend, MySQL qua Sequelize ORM cho dữ liệu, xác thực người dùng bằng JWT và thông báo qua Firebase Cloud Messaging.',
      role: 'Tôi phụ trách xây dựng giao diện cho phần lớn các trang trong dự án — từ trang chủ, danh sách phòng, đến trang chi tiết và giỏ đặt phòng.',
      tools: ['React', 'JavaScript', 'Ant Design', 'Node.js', 'Express.js', 'MySQL', 'Sequelize ORM', 'JWT'],
      process: [
        'Thiết kế cơ sở dữ liệu và sơ đồ quan hệ (ERD)',
        'Xây dựng RESTful API theo kiến trúc MVC (controllers, models, routers)',
        'Phát triển giao diện trang chủ, danh sách phòng, chi tiết phòng',
        'Tích hợp xác thực JWT và thông báo qua Firebase'
      ],
      result: 'Website hoạt động đầy đủ vòng đời đặt phòng — tìm kiếm, xem chi tiết, đặt phòng, quản lý tài khoản và trang quản trị; nhóm hoàn thành phần lớn yêu cầu đề ra ban đầu.',
      learned: 'Kinh nghiệm phối hợp trong một dự án full-stack nhiều người thật sự — từ thống nhất API contract giữa frontend/backend đến việc giữ giao diện nhất quán khi nhiều người cùng viết code.',
      gallery: [
        { src: 'assets/img/ltweb-booking/01.jpg', caption: 'Trang chi tiết phòng với ảnh và thông tin đặt phòng' },
        { src: 'assets/img/ltweb-booking/02.jpg', caption: 'Danh sách phòng kèm đánh giá từ người dùng' },
        { src: 'assets/img/ltweb-booking/03.jpg', caption: 'Sơ đồ quan hệ cơ sở dữ liệu (ERD) của hệ thống' }
      ]
    },
    {
      id: 'cloud-computing-aws',
      title: 'Triển khai Hạ tầng Mạng Cloud trên AWS',
      category: 'Cloud Infrastructure · DevOps',
      isGroup: false,
      team: [],
      cover: 'assets/img/cloud-computing-aws/cover.jpg',
      coverAlt: 'Website đã triển khai trên hạ tầng AWS hiển thị trên trình duyệt',
      summary: 'Thiết kế và triển khai hạ tầng mạng nhiều lớp trên AWS, thử nghiệm và so sánh ba phương án deploy khác nhau cho cùng một ứng dụng.',
      problem: 'Câu hỏi đặt ra: làm sao thiết kế một hạ tầng mạng cloud có kết nối rõ ràng giữa các thành phần, có khả năng mở rộng, và chọn được phương án triển khai phù hợp về chi phí lẫn hiệu năng — thay vì chỉ chạy một máy chủ đơn lẻ.',
      approach: 'Tôi xây dựng 3 VPC riêng biệt và kết nối chúng — trước bằng VPC Peering, sau đó nâng cấp lên Transit Gateway để quản lý tập trung hơn. Ứng dụng được container hóa bằng Docker, sau đó thử nghiệm triển khai theo ba hướng khác nhau: Web Server + RDS, AWS App Runner, và Amazon ECS.',
      role: 'Dự án cá nhân — tôi thiết kế và triển khai toàn bộ hạ tầng, từ mạng đến ứng dụng.',
      tools: ['AWS VPC', 'AWS Transit Gateway', 'Docker', 'AWS ECR', 'AWS App Runner', 'AWS ECS', 'AWS RDS', 'Load Balancer', 'CloudWatch'],
      process: [
        'Thiết kế và dựng 3 VPC, kết nối bằng VPC Peering rồi Transit Gateway',
        'Đóng gói ứng dụng bằng Docker và đẩy image lên Amazon ECR',
        'Triển khai thử nghiệm qua AWS App Runner và Amazon ECS với Load Balancer',
        'Đo và so sánh chi phí, độ phức tạp vận hành giữa ba phương án'
      ],
      result: 'Hạ tầng vận hành ổn định trên cả ba mô hình triển khai, cho ra một bộ so sánh thực tế về đánh đổi giữa chi phí, khả năng kiểm soát và độ đơn giản khi vận hành — cơ sở để chọn phương án phù hợp theo từng tình huống.',
      learned: 'Hiểu rõ hơn sự khác biệt giữa các mức độ trừu tượng hóa hạ tầng (tự quản lý server, serverless, container orchestration) và khi nào nên chọn phương án nào.',
      gallery: [
        { src: 'assets/img/cloud-computing-aws/01.jpg', caption: 'Trang nội dung của website được phục vụ từ hạ tầng đã triển khai' },
        { src: 'assets/img/cloud-computing-aws/02.jpg', caption: 'Các phiên terminal thao tác triển khai và cấu hình hạ tầng' },
        { src: 'assets/img/cloud-computing-aws/03.jpg', caption: 'Một chức năng của ứng dụng đang chạy thật trên hạ tầng cloud' }
      ]
    },
    {
      id: 'mobile-banking-flutter',
      title: 'Ứng dụng Ngân hàng Di động',
      category: 'Mobile Development · Nhóm 3 người',
      isGroup: true,
      team: ['Nguyễn Long Thiên Thuận', 'Nguyễn Trọng Hiếu', 'Nguyễn Hoàng Nhật Tân'],
      cover: 'assets/img/mobile-banking-flutter/cover.jpg',
      coverAlt: 'Giao diện ứng dụng ngân hàng di động hiển thị thông tin tài khoản',
      summary: 'Ứng dụng di động mô phỏng các nghiệp vụ ngân hàng cốt lõi, chạy đa nền tảng Android/iOS bằng Flutter.',
      problem: 'Mô phỏng một trải nghiệm ứng dụng ngân hàng di động hoàn chỉnh — không chỉ giao diện đẹp mà còn có luồng nghiệp vụ thật: đăng nhập, xem tài khoản, chuyển khoản, thông báo giao dịch.',
      approach: 'Nhóm chọn Flutter để chạy được trên cả Android và iOS từ một codebase, kết hợp Firebase cho xác thực và thông báo đẩy (FCM), cùng backend Node.js/Express/MySQL xử lý nghiệp vụ tài khoản và giao dịch.',
      role: 'Tôi phụ trách phần giao diện ứng dụng — thiết kế và hiện thực các màn hình chính người dùng tương tác trực tiếp.',
      tools: ['Flutter', 'Dart', 'Firebase', 'Node.js', 'Express.js', 'MySQL', 'Sequelize ORM'],
      process: [
        'Thiết kế luồng UI/UX cho các màn hình: đăng nhập, trang chủ, chuyển khoản, thông báo',
        'Hiện thực giao diện Flutter đa nền tảng',
        'Tích hợp Firebase Authentication và Cloud Messaging',
        'Kết nối API backend cho các nghiệp vụ tài khoản/giao dịch'
      ],
      result: 'Ứng dụng mô phỏng đầy đủ các luồng chính của một app ngân hàng: đăng nhập, xem số dư, chuyển khoản, lịch sử giao dịch và thông báo real-time.',
      learned: 'Kinh nghiệm thực tế về phát triển mobile đa nền tảng và phối hợp frontend di động với một backend do người khác trong nhóm phụ trách.',
      gallery: [
        { src: 'assets/img/mobile-banking-flutter/01.jpg', caption: 'Màn hình splash và xác thực người dùng' },
        { src: 'assets/img/mobile-banking-flutter/02.jpg', caption: 'Trung tâm thông báo giao dịch' },
        { src: 'assets/img/mobile-banking-flutter/03.jpg', caption: 'Màn hình thực hiện chuyển khoản' }
      ]
    },
    {
      id: 'testing-cicd',
      title: 'Pipeline Kiểm thử & Triển khai Tự động',
      category: 'QA · DevOps',
      isGroup: false,
      team: [],
      cover: 'assets/img/testing-cicd/cover.jpg',
      coverAlt: 'Newman Test Dashboard hiển thị kết quả kiểm thử tự động',
      summary: 'Xây dựng quy trình kiểm thử API tự động và pipeline CI/CD khép kín, từ test case đến triển khai trên cloud.',
      problem: 'Kiểm thử thủ công tốn thời gian, dễ bỏ sót các trường hợp biên và lỗ hổng bảo mật cơ bản mỗi khi hệ thống thay đổi — đặc biệt với các chức năng nhạy cảm như đăng nhập.',
      approach: 'Tôi tự động hóa kiểm thử bằng Postman/Newman, tách dữ liệu test khỏi logic (data-driven testing), bổ sung các kịch bản kiểm thử bảo mật cơ bản (SQL Injection, XSS), sau đó nối toàn bộ vào một pipeline CI/CD bằng GitHub Actions và triển khai bằng Docker lên AWS EC2.',
      role: 'Dự án cá nhân — tôi xây dựng toàn bộ quy trình từ test case đến pipeline triển khai.',
      tools: ['Postman', 'Newman', 'GitHub Actions', 'Docker', 'AWS EC2'],
      process: [
        'Viết bộ test case cho chức năng đăng nhập, tách dữ liệu test khỏi logic',
        'Bổ sung kiểm thử bảo mật: SQL Injection, XSS, HTML Injection',
        'Thiết lập pipeline CI/CD tự động chạy test trên GitHub Actions',
        'Đóng gói ứng dụng bằng Docker và triển khai tự động lên AWS EC2'
      ],
      result: 'Toàn bộ quy trình test–build–deploy chuyển từ thao tác thủ công sang tự động hóa hoàn toàn, giảm đáng kể thời gian và rủi ro bỏ sót lỗi khi có thay đổi mới.',
      learned: 'Tư duy DevOps thực sự thay đổi cách tôi nhìn kiểm thử — không phải bước kiểm tra cuối cùng, mà là một phần chạy liên tục trong suốt vòng đời phát triển.',
      gallery: [
        { src: 'assets/img/testing-cicd/01.jpg', caption: 'Bộ test case được tổ chức trong Postman Collection' },
        { src: 'assets/img/testing-cicd/02.jpg', caption: 'Pipeline CI/CD chạy tự động trên GitHub Actions' },
        { src: 'assets/img/testing-cicd/03.jpg', caption: 'API phản hồi thành công sau khi triển khai lên AWS EC2' }
      ]
    }
  ],

  /* ============ OTHER PROJECTS (compact, no images) ============ */
  moreProjects: [
    {
      id: 'cd1-order-system',
      title: 'Hệ thống Đặt hàng, Báo giá & Hợp đồng Tự động',
      category: 'Web · Cloud',
      oneLiner: 'Web app quản lý đặt hàng–báo giá–hợp đồng theo kiến trúc microservices, triển khai trên AWS (VPC, EC2 Auto Scaling, RDS Multi-AZ).',
      tech: ['AWS', 'Microservices', 'JWT', 'Auto Scaling']
    },
    {
      id: 'bigdata-ethereum',
      title: 'Phân tích Mạng lưới Giao dịch Ethereum',
      category: 'Big Data · Graph Analytics',
      oneLiner: 'Phân tích ~700.000 giao dịch Ethereum bằng lý thuyết đồ thị (PageRank, Connected Components) trên Apache Spark, trực quan hóa qua dashboard.',
      tech: ['Apache Spark', 'GraphFrames', 'Streamlit', 'Python']
    },
    {
      id: 'ml-iris',
      title: 'Pipeline Học máy Phân loại Hoa Iris',
      category: 'Machine Learning',
      oneLiner: 'Thực hành trọn quy trình học máy — thu thập, tiền xử lý, huấn luyện, đánh giá — cho bài toán phân loại bằng Scikit-learn.',
      tech: ['Python', 'Scikit-learn', 'Pandas']
    },
    {
      id: 'nmktdl-tableau',
      title: 'Phân tích Tác động Khuyến mãi đến Doanh thu Siêu thị',
      category: 'Data Visualization',
      oneLiner: 'Dùng Tableau phân tích dữ liệu bán hàng, xác định nhóm sản phẩm nên/không nên áp dụng khuyến mãi dựa trên lợi nhuận thực tế.',
      tech: ['Tableau', 'Excel']
    },
    {
      id: 'tkweb-fashion',
      title: 'Giao diện Website Thời trang',
      category: 'Web Design · Nhóm 3 người',
      oneLiner: 'Thiết kế 8 trang giao diện responsive cho một shop thời trang, từ trang chủ đến giỏ hàng.',
      tech: ['HTML/CSS', 'Tailwind CSS', 'Bootstrap']
    },
    {
      id: 'qtptpmhd-tour',
      title: 'Website Quản lý Du lịch & Tour',
      category: 'Web · Nhóm 3 người',
      oneLiner: 'Nền tảng kết nối doanh nghiệp lữ hành và khách hàng, hỗ trợ đặt tour, thanh toán và thống kê doanh thu theo kiến trúc MVC.',
      tech: ['MVC', 'SQL Server', 'UML']
    },
    {
      id: 'iot-devicehive',
      title: 'Hệ thống IoT tích hợp Cảm biến Thực',
      category: 'IoT · Nhóm 2 người',
      oneLiner: 'Triển khai nền tảng DeviceHive thu thập dữ liệu cảm biến thời gian thực qua MQTT/HTTP, so sánh triển khai Docker và Serverless.',
      tech: ['DeviceHive', 'MQTT', 'Docker']
    },
    {
      id: 'oop-exam-management',
      title: 'Ứng dụng Quản lý Thi tốt nghiệp THPT',
      category: 'Desktop · OOP',
      oneLiner: 'Ứng dụng WinForms áp dụng lập trình hướng đối tượng (kế thừa, đóng gói) để quản lý học sinh, giáo viên và điểm số.',
      tech: ['C#', 'WinForms', 'UML']
    },
    {
      id: 'csharp-atm',
      title: 'Ứng dụng Mô phỏng Máy ATM',
      category: 'Desktop · Nhóm 3 người',
      oneLiner: 'Ứng dụng WPF mô phỏng nghiệp vụ ATM ngân hàng, mô hình hóa hệ thống bằng UML trước khi lập trình.',
      tech: ['C#', 'WPF', 'SQL Server']
    },
    {
      id: 'ltgame-mess-adventure',
      title: 'Mess Adventure — Game Phiêu lưu 2D',
      category: 'Game Development · Nhóm 3 người',
      oneLiner: 'Game 2D trên Unity với cơ chế bẫy và va chạm vật lý; phụ trách phần thiết kế bẫy và lập trình gameplay.',
      tech: ['Unity', 'C#']
    },
    {
      id: 'computer-graphics-toon',
      title: 'Pipeline Đồ họa Toon Shading',
      category: 'Computer Graphics',
      oneLiner: 'Nghiên cứu kỹ thuật toon shading và edge detection để mô phỏng hiệu ứng hoạt hình cho mô hình 3D thời gian thực.',
      tech: ['Real-time Rendering', 'NPR']
    },
    {
      id: 'tnpt-enumeration',
      title: 'Điều tra Thông tin Hệ thống (Enumeration)',
      category: 'Security · Nhóm 3 người',
      oneLiner: 'Thực hành kỹ thuật Enumeration trong kiểm thử xâm nhập trên môi trường giả lập, đề xuất cải thiện cấu hình bảo mật.',
      tech: ['Penetration Testing']
    },
    {
      id: 'tmdt-fraud-analysis',
      title: 'Phân tích Lừa đảo Thương mại Điện tử',
      category: 'Research',
      oneLiner: 'Nghiên cứu quy trình lừa đảo qua combo du lịch giá rẻ và các biện pháp nhận diện, phòng tránh.',
      tech: ['Research & Analysis']
    }
  ],

  education: {
    degree: 'Cử nhân Công nghệ Thông tin',
    school: 'Trường Đại học Bình Dương',
    faculty: 'Khoa Công nghệ Thông tin, Robot & Trí tuệ Nhân tạo',
    status: 'Đang theo học',
    note: 'Chương trình bao gồm nền tảng lập trình hướng đối tượng, phát triển web, cơ sở dữ liệu, cùng các môn chuyên sâu như AI, machine learning, big data, cloud computing, an toàn thông tin và quản trị dự án phần mềm.'
  },

  achievements: [
    'Tự tay xây dựng và hoàn thiện nhiều sản phẩm trải dài Data Science, AI, Web, Cloud, Mobile và DevOps',
    'Tự thiết kế & triển khai một hệ thống phân tích dữ liệu dạng dashboard hoàn chỉnh, từ thu thập đến trực quan hóa',
    'Thiết kế và triển khai hạ tầng mạng nhiều lớp, container hóa ứng dụng trên AWS',
    'Kinh nghiệm làm việc trong các nhóm 2–4 người ở nhiều dự án full-stack và mobile thực tế'
  ],

  contact: {
    email: '22050101@student.bdu.edu.vn',
    linkedin: 'https://www.linkedin.com/in/t%C3%A2n-nguy%E1%BB%85n-ho%C3%A0ng-nh%E1%BA%ADt-520640313/',
    github: 'https://github.com/nhattannn222'
  }
};
