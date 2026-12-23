/**
 * Portfolio content — Nguyễn Hoàng Nhật Tân
 * Mọi con số ở đây đều lấy từ báo cáo dự án; chỉ thêm số nào giải thích được khi phỏng vấn.
 * Không chứa điểm số / GPA.
 *
 * Trang có 2 bản, cùng một dữ liệu:  ?for=data  (Data / AI)  và  ?for=blockchain
 */
window.PORTFOLIO_DATA = {

  identity: { name: 'Nguyễn Hoàng Nhật Tân' },

  defaultTrack: 'data',

  /* ============ HAI HƯỚNG ỨNG TUYỂN ============ */
  tracks: {
    data: {
      label: 'Data / AI',
      status: 'Tìm vị trí Intern / Fresher · Data / AI',
      headline: 'Biến dữ liệu thô thành công cụ người khác dùng được.',
      intro: 'Tôi đi trọn đường từ dữ liệu đến sản phẩm: gom và làm sạch dữ liệu, chọn mô hình, đo kết quả, rồi đưa vào một dashboard bấm được. Sinh viên CNTT, Đại học Bình Dương.',
      cv: 'assets/cv/NguyenHoangNhatTan_CV_Data-AI.pdf',
      projects: ['ethereum-graph', 'ds-quan-com', 'ai-license-plate', 'bdu-studenttrust'],
      more: ['ml-iris', 'nmktdl-tableau', 'cloud-computing-aws', 'testing-cicd', 'ltweb-booking', 'mobile-banking-flutter'],
      skills: ['data', 'web', 'cloud', 'blockchain'],
      proof: [
        { value: '700.000', label: 'giao dịch Ethereum đưa vào phân tích đồ thị', project: 'ethereum-graph' },
        { value: '77,5%', label: 'F1-score, mô hình dự báo khách quay lại', project: 'ds-quan-com' },
        { value: '3.012', label: 'ảnh dùng cho 2 mô hình YOLOv8', project: 'ai-license-plate' },
        { value: '72/72', label: 'test tự động pass ở đồ án tốt nghiệp', project: 'bdu-studenttrust' }
      ],
      about: [
        'Tôi muốn làm việc ở chỗ dữ liệu trở thành quyết định.',
        'Một quán ăn muốn biết vì sao khách không quay lại. Một mạng lưới có hàng trăm nghìn giao dịch mà không ai nhìn ra ví nào quan trọng. Tôi thích những câu hỏi như vậy, vì trả lời xong là có người dùng được ngay.',
        'Nền tảng web giúp tôi không dừng ở notebook: kết quả phân tích nào tôi cũng cố đưa thành một màn hình để người không rành kỹ thuật tự bấm và tự hiểu.'
      ],
      cvSummary: 'Sinh viên CNTT định hướng Data / AI. Đã tự làm trọn quy trình từ thu thập, làm sạch dữ liệu, xây dựng và đánh giá mô hình đến dashboard tương tác. Có nền tảng web và blockchain để đưa kết quả thành sản phẩm.'
    },
    blockchain: {
      label: 'Blockchain',
      status: 'Tìm vị trí Intern / Fresher · Blockchain',
      headline: 'Xây ứng dụng blockchain chứng minh được mà không lộ dữ liệu.',
      intro: 'Đồ án tốt nghiệp của tôi là một hệ thống Zero-Knowledge hoàn chỉnh: tự viết mạch Circom, smart contract Solidity, backend NestJS và giao diện React, đã triển khai trên Sepolia. Sinh viên CNTT, Đại học Bình Dương.',
      cv: 'assets/cv/NguyenHoangNhatTan_CV_Blockchain.pdf',
      projects: ['bdu-studenttrust', 'ethereum-graph', 'testing-cicd', 'ds-quan-com'],
      more: ['cloud-computing-aws', 'tnpt-enumeration', 'cd1-order-system', 'ltweb-booking', 'ai-license-plate', 'mobile-banking-flutter'],
      skills: ['blockchain', 'web', 'cloud', 'data'],
      proof: [
        { value: '9', label: 'smart contract trên Sepolia, xem được trên Etherscan', project: 'bdu-studenttrust' },
        { value: '3', label: 'mạch Zero-Knowledge viết bằng Circom', project: 'bdu-studenttrust' },
        { value: '72/72', label: 'test pass, 41 test dùng proof Groth16 thật', project: 'bdu-studenttrust' },
        { value: '700.000', label: 'giao dịch Ethereum đưa vào phân tích đồ thị', project: 'ethereum-graph' }
      ],
      about: [
        'Tôi quan tâm đến phần khó của blockchain: riêng tư, kiểm chứng và trải nghiệm người dùng.',
        'Đồ án của tôi bắt đầu từ một chuyện rất đời thường: sinh viên phải nộp cả bảng điểm chỉ để chứng minh mình đủ điều kiện. Tôi dùng Zero-Knowledge Proof để bên xác minh chỉ nhận đúng một kết luận, còn người dùng không cần cài ví hay trả phí gas.',
        'Tôi cũng nhìn blockchain từ phía dữ liệu, qua dự án phân tích đồ thị 700.000 giao dịch Ethereum để tìm ví có ảnh hưởng và giao dịch bất thường.'
      ],
      cvSummary: 'Sinh viên CNTT định hướng Blockchain. Đã tự xây một hệ thống Zero-Knowledge Proof end-to-end: mạch Circom, smart contract Solidity trên Sepolia, backend NestJS và giao diện React. Chú trọng kiểm thử các tình huống tấn công và bảo vệ dữ liệu người dùng.'
    }
  },

  /* Thông tin nhà tuyển dụng hay hỏi — để trống thì tự ẩn */
  quickFacts: [
    { label: 'Có thể bắt đầu', value: '' },     // TODO: vd 'Tháng 1/2027'
    { label: 'Khu vực', value: '' },            // TODO: vd 'TP.HCM / Bình Dương / Remote'
    { label: 'Hình thức', value: '' },          // TODO: vd 'Full-time'
    { label: 'Tiếng Anh', value: '' }           // TODO: vd 'Đọc tài liệu kỹ thuật tốt'
  ],

  /* Cách làm việc — mỗi ý đều có dự án chứng minh */
  principles: [
    { title: 'Kiểm thử cả đường đi xấu', desc: 'Proof hết hạn, bị sao chép, phát lại hay đã thu hồi đều có test riêng trong đồ án.', project: 'bdu-studenttrust' },
    { title: 'Nói rõ giới hạn', desc: 'Mỗi dự án đều ghi phần chưa tốt và bước tiếp theo, không chỉ khoe kết quả.', project: 'ds-quan-com' },
    { title: 'Làm tới khi dùng được', desc: 'Phân tích xong thì dựng thành dashboard để người khác tự khám phá.', project: 'ethereum-graph' }
  ],

  /* ============ KỸ NĂNG ============ */
  skills: {
    data: {
      title: 'Data & AI',
      desc: 'Làm sạch dữ liệu, phân tích đồ thị, huấn luyện, đánh giá mô hình và trực quan hóa.',
      tags: ['Python', 'Pandas', 'Scikit-learn', 'NetworkX', 'YOLOv8', 'Streamlit', 'Tableau'],
      usedIn: ['ethereum-graph', 'ds-quan-com', 'ai-license-plate']
    },
    blockchain: {
      title: 'Blockchain & Zero-Knowledge',
      desc: 'Viết mạch ZK, smart contract và kiểm thử các tình huống tấn công trên mạng EVM.',
      tags: ['Solidity', 'Hardhat', 'Circom', 'SnarkJS / Groth16', 'Ethers.js', 'Merkle Tree'],
      usedIn: ['bdu-studenttrust', 'ethereum-graph']
    },
    web: {
      title: 'Web & Backend',
      desc: 'Dựng giao diện, API và cơ sở dữ liệu để kết quả thành sản phẩm chạy được.',
      tags: ['React', 'JavaScript', 'NestJS', 'Node.js / Express', 'MySQL', 'Prisma'],
      usedIn: ['bdu-studenttrust', 'ds-quan-com', 'ltweb-booking']
    },
    cloud: {
      title: 'Cloud & DevOps',
      desc: 'Đóng gói, tự động chạy test và triển khai ứng dụng.',
      tags: ['Docker', 'GitHub Actions', 'AWS (VPC, EC2, ECS)', 'Postman / Newman'],
      usedIn: ['testing-cicd', 'cloud-computing-aws']
    }
  },

  /* ============ FEATURED CASE STUDIES ============ */
  featured: [
    {
      id: 'ethereum-graph',
      shortTitle: 'Đồ thị Ethereum',
      roleShort: 'Cá nhân · Dữ liệu → đồ thị → dashboard',
      facts: ['700.000 giao dịch, 9.497 block', 'PageRank, cộng đồng, bất thường', 'Dashboard lọc theo block'],
      title: 'Tìm ví quan trọng và giao dịch bất thường trên Ethereum',
      category: 'Data · Blockchain',
      isGroup: false,
      team: [],
      cover: 'assets/img/ethereum-graph/cover.jpg',
      coverAlt: 'Đồ thị mạng lưới giao dịch Ethereum, các ví ảnh hưởng nhất là những nút lớn ở giữa',
      summary: 'Biến 700.000 giao dịch Ethereum thành một mạng lưới có thể khám phá: ví nào là trung tâm, ví nào thuộc cùng một nhóm và giao dịch nào bất thường.',
      problem: 'Dữ liệu blockchain là công khai nhưng rất khó đọc. Nhìn vào bảng hàng trăm nghìn dòng, không ai biết ví nào đang giữ vai trò trung tâm hay giao dịch nào đáng chú ý.',
      approach: 'Tôi coi mỗi địa chỉ ví là một nút và mỗi giao dịch là một cạnh có trọng số theo phí (USD). Từ đó các thuật toán đồ thị cho biết ví nào có ảnh hưởng, ví nào tạo thành cộng đồng, còn phương pháp thống kê gắn cờ các giao dịch lệch hẳn so với phần còn lại.',
      role: 'Dự án cá nhân. Tôi thực hiện toàn bộ: lấy dữ liệu, làm sạch, tính toán đồ thị và xây dashboard.',
      tools: ['Python', 'Pandas', 'NetworkX', 'HDFS', 'Streamlit', 'PyVis', 'Bitquery API'],
      process: [
        'Lấy 700.000 giao dịch (28/07 – 01/08/2024) qua API của Bitquery, 18 cột dữ liệu, lưu trên HDFS',
        'Loại giao dịch thất bại, chuẩn hóa và gộp các cạnh trùng giữa hai ví',
        'Tính PageRank, Betweenness và Strength để xếp hạng ảnh hưởng; phát hiện cộng đồng',
        'Phát hiện bất thường bằng Z-score, MAD và Isolation Forest',
        'Dựng dashboard Streamlit: chọn khoảng block, xem bảng xếp hạng, đồ thị tương tác và tải CSV'
      ],
      result: 'Dashboard cho phép chọn một block hoặc gộp 5 block và xem ngay mạng lưới tương ứng. Ví dụ ở block 20436737 – 20436741 có 570 địa chỉ và 393 cạnh; các ví trung tâm và cạnh bất thường được liệt kê và đánh dấu trực tiếp trên đồ thị.',
      limits: 'Phần đồ thị chạy trong bộ nhớ của một máy nên phải xem theo từng khoảng block, và các địa chỉ chưa được gắn nhãn (sàn, DEX, bot). Bước tiếp theo là gắn nhãn địa chỉ và so sánh mạng lưới theo thời gian.',
      learned: 'Vẽ cả đồ thị lớn lên màn hình thì không ai đọc được gì. Chọn đúng lát cắt để hiển thị quan trọng không kém chọn thuật toán.',
      cvBullets: [
        'Phân tích 700.000 giao dịch Ethereum (9.497 block) dưới dạng đồ thị ví – giao dịch bằng Python, Pandas, NetworkX.',
        'Xếp hạng ví ảnh hưởng bằng PageRank / Betweenness, phát hiện cộng đồng và giao dịch bất thường (Z-score, MAD, Isolation Forest).',
        'Xây dashboard Streamlit để lọc theo block, xem đồ thị tương tác và xuất CSV.'
      ],
      gallery: [
        { src: 'assets/img/ethereum-graph/01.jpg', caption: 'Đồ thị tương tác của 5 block: nút càng lớn thì ví càng có ảnh hưởng' },
        { src: 'assets/img/ethereum-graph/02.jpg', caption: 'Dashboard đã đọc 700.000 dòng, cho chọn khoảng block cần xem' },
        { src: 'assets/img/ethereum-graph/03.jpg', caption: 'Bảng xếp hạng ví ảnh hưởng, thành phần liên thông và cộng đồng' },
        { src: 'assets/img/ethereum-graph/04.jpg', caption: 'Danh sách giao dịch bất thường phát hiện bằng Z-score' }
      ]
    },
    {
      id: 'bdu-studenttrust',
      shortTitle: 'BDU StudentTrust',
      roleShort: 'Cá nhân · Toàn bộ hệ thống',
      facts: ['9 smart contract trên Sepolia', '72/72 test tự động pass', 'Sinh proof trong 1,3–5,4 giây'],
      title: 'Chứng minh đủ điều kiện mà không cần nộp bảng điểm',
      category: 'BDU StudentTrust · Zero-Knowledge',
      badge: 'Đồ án tốt nghiệp 2026',
      isGroup: false,
      team: [],
      cvTitle: 'BDU StudentTrust: xác thực học vụ bằng Zero-Knowledge Proof',
      coverFit: 'contain', // ảnh là sơ đồ có chữ, không được cắt
      cover: 'assets/img/bdu-studenttrust/cover.jpg',
      coverAlt: 'Sơ đồ luồng ba vai trò Issuer – Holder – Verifier của hệ thống BDU StudentTrust',
      summary: 'Nền tảng chứng nhận số cho sinh viên: nhà trường cấp chứng nhận, sinh viên tự tạo bằng chứng Zero-Knowledge trên trình duyệt, nhà tuyển dụng chỉ nhận kết luận đúng hoặc sai.',
      problem: 'Sinh viên hiện phải nộp lặp lại nhiều giấy tờ nhạy cảm (CCCD, bảng điểm, giấy xác nhận sinh viên) cho từng đơn vị khác nhau — trong khi bên xác minh trên thực tế chỉ cần biết một kết luận đúng/sai (đủ điều kiện hay không). Điều này làm tăng nguy cơ rò rỉ dữ liệu và khiến sinh viên khó kiểm soát ai đang lưu giữ thông tin cá nhân của mình.',
      approach: 'Tôi thiết kế hệ thống theo mô hình ba vai trò Issuer – Holder – Verifier: nhà trường cấp chứng nhận học vụ đã ký số, sinh viên tự sinh bằng chứng Zero-Knowledge (zk-SNARKs/Groth16) ngay trên trình duyệt để chứng minh mình thỏa điều kiện mà không để lộ dữ liệu gốc, còn blockchain chỉ lưu commitment/Merkle root/trạng thái thu hồi — không lưu dữ liệu cá nhân dạng rõ.',
      role: 'Đồ án tốt nghiệp cá nhân — tôi tự thực hiện toàn bộ: thiết kế kiến trúc hệ thống, viết mạch Zero-Knowledge bằng Circom, phát triển smart contract Solidity, xây dựng backend NestJS và giao diện React cho cả ba phân hệ, cùng bộ kiểm thử tự động.',
      tools: ['zk-SNARKs (Groth16)', 'Circom', 'SnarkJS', 'Solidity', 'Hardhat', 'Poseidon Hash', 'Merkle Tree', 'ReactJS', 'NestJS', 'MySQL / Prisma', 'Ethers.js'],
      process: [
        'Thiết kế kiến trúc phân lớp Web2.5 (6 lớp) và mô hình ba vai trò Issuer – Holder – Verifier',
        'Viết 3 mạch Zero-Knowledge bằng Circom: GPAThreshold, PrerequisiteEligibility (chứng minh qua Merkle Tree), CredentialOwnership',
        'Phát triển 9 smart contract Solidity (3 registry, 3 gateway, 3 verifier sinh từ mạch bằng SnarkJS) và triển khai lên Sepolia bằng Hardhat',
        'Xây dựng backend NestJS quản lý vòng đời credential và ứng dụng React chia theo vai trò: Student Wallet, Issuer Portal, Verifier Portal',
        'Viết 72 kịch bản kiểm thử tự động: 41 cho mạch và smart contract dùng proof Groth16 thật (không mock), 31 cho backend. Có cả ca proof hết hạn, bị sao chép, phát lại và credential đã thu hồi'
      ],
      result: 'Nguyên mẫu chạy end-to-end trên Sepolia (chainId 11155111). 72/72 test tự động pass, sinh proof trong 1,3–5,4 giây tùy mạch (đo trên máy phát triển), chi phí xác minh khoảng 322.000–346.000 gas. Theo thiết kế, bên xác minh không nhận trường dữ liệu cá nhân gốc nào, chỉ nhận kết luận đúng hoặc sai kèm bằng chứng.',
      limits: 'Đây là nguyên mẫu trên testnet, chưa qua kiểm toán bảo mật độc lập. Khóa ví relayer còn nằm ở biến môi trường, cần chuyển sang KMS/HSM; giao diện mới kiểm thử thủ công.',
      cvBullets: [
        'Tự thiết kế và xây toàn bộ hệ thống: 3 mạch Circom, 9 smart contract trên Sepolia, backend NestJS, giao diện React.',
        'Viết 72 test tự động (41 test dùng proof Groth16 thật), gồm các ca phát lại, sao chép và thu hồi proof; 72/72 pass.',
        'Sinh proof trong 1,3–5,4 giây; người dùng không cần cài ví hay trả phí gas nhờ ví relayer ở backend.'
      ],
      learned: 'Tự tay biến một khái niệm mật mã học trừu tượng thành một hệ thống chạy được với giao dịch blockchain thật, dạy tôi cách cân bằng giữa lý thuyết mật mã, chi phí gas thực tế và trải nghiệm người dùng phổ thông — đồng thời rèn thói quen viết kiểm thử cho cả những "đường đi xấu" (proof bị phát lại, bị sao chép, credential đã thu hồi) chứ không chỉ đường đi đúng.',
      verifyLinks: [
        { label: 'IssuerRegistry — đăng ký tổ chức cấp phát', url: 'https://sepolia.etherscan.io/address/0x5DEc20a992D38eBA313757d229156C70a24CB146' },
        { label: 'CredentialRegistry — lưu commitment & Merkle root', url: 'https://sepolia.etherscan.io/address/0x72676B2d3C9B8303FDc73b469513DD71f6054B05' },
        { label: 'RevocationRegistry — trạng thái thu hồi & nullifier', url: 'https://sepolia.etherscan.io/address/0x9688B1FDf727eD58bE2CdE2aF7B4CBD01A5F4E10' },
        { label: 'Groth16Verifier (GPAThreshold)', url: 'https://sepolia.etherscan.io/address/0x448ea71D839A4a0eFC532dcE645C492f4E31bDE7' },
        { label: 'ProofGateway — gateway cho STUDENT_STATUS', url: 'https://sepolia.etherscan.io/address/0x77AD85a541980D4F263118AD28BE741E3d15A54c' },
        { label: 'Groth16VerifierPrerequisite', url: 'https://sepolia.etherscan.io/address/0xcF1Dcbde7720dc2Eb18eC323e0f47bB8926efCc6' },
        { label: 'PrerequisiteGateway', url: 'https://sepolia.etherscan.io/address/0x1f022151Adc1d120efA09E57868aEEB6004f4005' },
        { label: 'Groth16VerifierOwnership', url: 'https://sepolia.etherscan.io/address/0xB699ab141fEDcd7b40A1b2b406076192670B0Fa0' },
        { label: 'OwnershipGateway — 4 loại credential dùng chung', url: 'https://sepolia.etherscan.io/address/0x3F1E97841bf43F4D053726F367703D8BF06c5081' }
      ],
      gallery: [
        { src: 'assets/img/bdu-studenttrust/01.jpg', caption: 'Kiến trúc phân lớp Web2.5 — từ giao diện đến lớp Zero-Knowledge và blockchain' },
        { src: 'assets/img/bdu-studenttrust/02.jpg', caption: '72/72 test tự động pass; thời gian sinh proof và gas đo trên Sepolia' },
        { src: 'assets/img/bdu-studenttrust/03.jpg', caption: 'So sánh mức độ chia sẻ dữ liệu cá nhân: cách truyền thống và BDU StudentTrust' }
      ]
    },
    {
      id: 'ds-quan-com',
      shortTitle: 'Dashboard quán ăn',
      roleShort: 'Cá nhân · Khảo sát → mô hình → dashboard',
      facts: ['F1 77,5% · Accuracy 71%', '552 phản hồi khảo sát', 'Tự cài Logistic Regression'],
      title: 'Dự báo khách có quay lại quán ăn hay không',
      category: 'Data Analytics · Product',
      isGroup: false,
      team: [],
      cover: 'assets/img/ds-quan-com/cover.jpg',
      coverAlt: 'Dashboard phân tích dữ liệu khách hàng quán ăn với biểu đồ và bảng dữ liệu',
      summary: 'Từ 552 phiếu khảo sát đến một dashboard giúp chủ quán biết yếu tố nào liên quan đến việc khách quay lại, và thử thay đổi từng yếu tố.',
      problem: 'Phần lớn quán ăn nhỏ ra quyết định (thực đơn, dịch vụ, giữ chân khách) dựa trên cảm tính của chủ quán, không có dữ liệu hỗ trợ, dẫn đến khó dự đoán và cải thiện trải nghiệm khách hàng một cách có căn cứ.',
      approach: 'Tôi xây dựng một quy trình khoa học dữ liệu đầy đủ: thiết kế khảo sát thu thập phản hồi khách hàng, làm sạch và chuẩn hóa dữ liệu, sau đó tự cài đặt một mô hình Hồi quy Logistic bằng JavaScript để dự đoán xác suất khách quay lại, kết hợp kỹ thuật Trung bình động (Moving Average) để dự báo xu hướng ngắn hạn.',
      role: 'Dự án cá nhân — tôi thực hiện toàn bộ: thiết kế khảo sát, xử lý dữ liệu, xây dựng mô hình dự đoán và phát triển giao diện dashboard.',
      tools: ['JavaScript', 'ReactJS', 'Material-UI', 'Chart.js', 'Logistic Regression', 'Moving Average'],
      process: [
        'Thu thập 552 phản hồi khảo sát qua Google Forms',
        'Làm sạch, chuẩn hóa và lựa chọn đặc trưng cho mô hình',
        'Tự cài đặt Hồi quy Logistic bằng JavaScript với 9 đặc trưng, chia 75% huấn luyện và 25% kiểm thử',
        'Xây dashboard React có 4 trang: mô tả, mô hình, dự báo 7 ngày bằng trung bình động và góp ý của khách'
      ],
      result: 'Trên 138 mẫu kiểm thử, mô hình đạt Accuracy 71,0%, Precision 80,2%, Recall 75,0% và F1 77,5%. Chủ quán có thể xem trọng số từng yếu tố, kéo thanh trượt để thử tình huống và theo dõi xu hướng khách quay lại.',
      limits: 'Nếu luôn đoán "khách sẽ quay lại" thì đã đúng 66,7%, nên mức cải thiện của mô hình còn khiêm tốn. Dữ liệu 552 dòng là nhỏ và mô hình tuyến tính. Bước tiếp theo là thêm dữ liệu, dùng cross-validation và so sánh với mô hình cây.',
      cvBullets: [
        'Thu thập và làm sạch 552 phản hồi khảo sát; tự cài Logistic Regression bằng JavaScript với 9 đặc trưng.',
        'Đạt F1 77,5%, Precision 80,2%, Accuracy 71,0% trên 138 mẫu kiểm thử (mức cơ sở 66,7%).',
        'Xây dashboard React có mô phỏng tình huống và dự báo xu hướng 7 ngày cho chủ quán.'
      ],
      learned: 'Tự cài đặt thuật toán học máy giúp tôi hiểu sâu cách nó thực sự hoạt động, thay vì chỉ gọi một thư viện có sẵn — và quan trọng hơn, tôi học được cách biến một insight dữ liệu thành công cụ mà người không rành kỹ thuật vẫn dùng được.',
      gallery: [
        { src: 'assets/img/ds-quan-com/01.jpg', caption: 'Kết quả huấn luyện, trọng số từng yếu tố và phần thử tình huống' },
        { src: 'assets/img/ds-quan-com/02.jpg', caption: 'Trang tổng hợp góp ý chi tiết từ khách hàng' },
        { src: 'assets/img/ds-quan-com/03.jpg', caption: 'Dự báo xu hướng ngắn hạn bằng trung bình động 7 ngày' }
      ]
    },
    {
      id: 'ai-license-plate',
      shortTitle: 'Nhận diện biển số',
      roleShort: 'Cá nhân · Dữ liệu, huấn luyện, thử nghiệm',
      facts: ['3.012 ảnh, 2 mô hình YOLOv8', 'Phát hiện nhiều xe trong một ảnh'],
      title: 'Phát hiện và đọc biển số xe máy từ ảnh',
      category: 'Computer Vision · AI',
      isGroup: false,
      team: [],
      cover: 'assets/img/ai-license-plate/cover.jpg',
      coverAlt: 'Kết quả nhận diện biển số xe máy với khung phát hiện màu xanh',
      summary: 'Hai mô hình YOLOv8 nối tiếp nhau: một mô hình tìm biển số trong ảnh, một mô hình đọc từng ký tự trên biển số xe máy Việt Nam.',
      problem: 'Việc kiểm tra, đối chiếu biển số xe thủ công — trong kiểm soát vi phạm giao thông, an ninh khu vực hay quản lý bãi đỗ xe — tốn thời gian và dễ sai sót ở quy mô lớn.',
      approach: 'Tôi huấn luyện mô hình phát hiện đối tượng YOLOv8 để khoanh vùng biển số trong ảnh, sau đó thực hiện phân đoạn ký tự (character segmentation) để nhận diện từng ký tự trên biển số.',
      role: 'Dự án cá nhân. Tôi chuẩn bị dữ liệu, huấn luyện hai mô hình và thử nghiệm trên ảnh thực tế.',
      tools: ['Python', 'YOLOv8', 'Google Colab'],
      process: [
        'Chuẩn bị 2 tập dữ liệu: 2.612 ảnh xe để tìm biển số và 400 ảnh biển số để đọc ký tự',
        'Huấn luyện YOLOv8n phát hiện biển số trong 50 epoch, chia dữ liệu 70/20/10',
        'Huấn luyện mô hình thứ hai trong 10 epoch để nhận diện từng ký tự',
        'Thử trên ảnh thực tế và ghi lại các trường hợp sai'
      ],
      result: 'Mô hình tìm được biển số của nhiều xe trong cùng một ảnh; ở các ảnh minh họa, độ tin cậy của khung phát hiện vào khoảng 99%. Phần đọc ký tự hoạt động tốt với biển số rõ nét.',
      limits: 'Ký tự mờ, thiếu sáng hoặc bị che vẫn bị đọc sai, vì tập ký tự chỉ có 400 ảnh. Bước tiếp theo là tăng dữ liệu ký tự, đo mAP trên tập kiểm thử và thử mô hình CRNN.',
      cvBullets: [
        'Huấn luyện 2 mô hình YOLOv8 nối tiếp (tìm biển số, đọc ký tự) trên 3.012 ảnh xe máy Việt Nam.',
        'Phát hiện nhiều biển số trong một ảnh; phân tích lỗi đọc ký tự do ảnh mờ và thiếu sáng.'
      ],
      learned: 'Kinh nghiệm thực hành object detection trọn vẹn — từ chuẩn bị dữ liệu, huấn luyện, đến việc nhận ra giới hạn thực tế của mô hình khi dữ liệu đầu vào không lý tưởng.',
      gallery: [
        { src: 'assets/img/ai-license-plate/01.jpg', caption: 'Phát hiện biển số với độ tin cậy 99% trên một xe đơn lẻ' },
        { src: 'assets/img/ai-license-plate/02.jpg', caption: 'Kết quả phân đoạn ký tự trên biển số #1' },
        { src: 'assets/img/ai-license-plate/03.jpg', caption: 'Kết quả phân đoạn ký tự trên biển số #2' }
      ]
    },
    {
      id: 'ltweb-booking',
      shortTitle: 'Web đặt phòng',
      roleShort: 'Nhóm 3 · Phụ trách giao diện',
      facts: ['Full-stack: React + Express + MySQL', 'Xác thực JWT'],
      title: 'Website đặt phòng trực tuyến',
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
      shortTitle: 'Hạ tầng AWS',
      roleShort: 'Cá nhân · Từ mạng đến ứng dụng',
      facts: ['3 VPC: Peering → Transit Gateway', 'So sánh 3 phương án deploy'],
      title: 'So sánh 3 cách triển khai ứng dụng trên AWS',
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
      shortTitle: 'App ngân hàng',
      roleShort: 'Nhóm 3 · Phụ trách giao diện',
      facts: ['Flutter đa nền tảng', 'Firebase Auth + Cloud Messaging'],
      title: 'Ứng dụng ngân hàng di động',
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
      shortTitle: 'Pipeline CI/CD',
      roleShort: 'Cá nhân · Test → CI/CD → deploy',
      facts: ['Test API + SQLi / XSS', 'GitHub Actions → Docker → EC2'],
      title: 'Tự động kiểm thử và triển khai API',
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
      result: 'Mỗi lần có thay đổi, pipeline tự chạy test, đóng gói và triển khai lên EC2, thay cho các bước làm tay.',
      cvBullets: [
        'Tự động hóa test API bằng Postman / Newman, gồm các ca SQL Injection và XSS.',
        'Nối test, build Docker và triển khai lên AWS EC2 bằng GitHub Actions.'
      ],
      learned: 'Tư duy DevOps thực sự thay đổi cách tôi nhìn kiểm thử — không phải bước kiểm tra cuối cùng, mà là một phần chạy liên tục trong suốt vòng đời phát triển.',
      gallery: [
        { src: 'assets/img/testing-cicd/01.jpg', caption: 'Bộ test case được tổ chức trong Postman Collection' },
        { src: 'assets/img/testing-cicd/02.jpg', caption: 'Pipeline CI/CD chạy tự động trên GitHub Actions' },
        { src: 'assets/img/testing-cicd/03.jpg', caption: 'API phản hồi thành công sau khi triển khai lên AWS EC2' }
      ]
    }
  ],

  /* ============ DỰ ÁN KHÁC (thẻ nhỏ) ============ */
  moreProjects: [
    {
      id: 'ml-iris',
      title: 'So sánh các mô hình học máy cơ bản',
      category: 'Machine Learning',
      oneLiner: 'So sánh 5 mô hình phân loại, thêm phân cụm và hồi quy trên cùng một quy trình Scikit-learn. GMM phân cụm sát nhãn thật hơn KMeans (ARI 0,90 so với 0,72).',
      repo: 'https://github.com/nhattannn222/Machine-Learning',
      tech: ['Python', 'Scikit-learn', 'Pandas']
    },
    {
      id: 'nmktdl-tableau',
      title: 'Khuyến mãi có làm siêu thị lãi hơn không?',
      category: 'Data Visualization',
      oneLiner: 'Phân tích bán hàng bằng Tableau: giảm giá 70–80% nhóm Binders làm lợi nhuận âm, còn mức 20% với nhóm Phones thì hiệu quả.',
      tech: ['Tableau', 'Excel']
    },
    {
      id: 'cd1-order-system',
      title: 'Hệ thống đặt hàng, báo giá và hợp đồng',
      category: 'Web · Cloud',
      oneLiner: 'Web app quản lý đặt hàng–báo giá–hợp đồng theo kiến trúc microservices, triển khai trên AWS (VPC, EC2 Auto Scaling, RDS Multi-AZ).',
      tech: ['AWS', 'Microservices', 'JWT', 'Auto Scaling']
    },
    {
      id: 'tnpt-enumeration',
      title: 'Thu thập thông tin hệ thống trong kiểm thử xâm nhập',
      category: 'Security · Nhóm 3 người',
      oneLiner: 'Thực hành kỹ thuật Enumeration trong kiểm thử xâm nhập trên môi trường giả lập, đề xuất cải thiện cấu hình bảo mật.',
      tech: ['Penetration Testing']
    }
  ],

  /* Đã cất đi để trang tập trung. Muốn hiện lại: chuyển sang moreProjects và thêm id vào tracks.*.more */
  archivedProjects: [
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
    note: 'Đồ án tốt nghiệp: BDU StudentTrust, nền tảng xác thực học vụ bằng Zero-Knowledge Proof. Môn chuyên sâu: Machine Learning, Big Data, AI, Cloud Computing, An toàn thông tin.'
  },

  contact: {
    email: '22050101@student.bdu.edu.vn',
    linkedin: 'https://www.linkedin.com/in/t%C3%A2n-nguy%E1%BB%85n-ho%C3%A0ng-nh%E1%BA%ADt-520640313/',
    github: 'https://github.com/nhattannn222'
  }
};
