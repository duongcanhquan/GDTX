export const motivationalQuotes = [
  'Mỗi ngày học là một bước gần hơn tới tương lai bạn chọn.',
  'Văn hóa vững vàng — nghề nghiệp sẵn sàng — cơ hội rộng mở.',
  'GDTX × Việt Mỹ: nơi ước mơ được trang bị bằng kỹ năng thực chiến.',
] as const

export const heroSlides = [
  {
    id: 'slide-1',
    title: 'Học Văn Hóa — Nắm Nghề Trong Tay',
    subtitle: 'Lộ trình 3.4 năm · 2 bằng · 0đ học phí nghề',
    gradient: 'from-pink-500 via-rose-400 to-orange-400',
    emoji: '🎓',
  },
  {
    id: 'slide-2',
    title: 'GDTX không còn là lựa chọn phụ',
    subtitle: 'Học song hành văn hóa THPT + Trung cấp nghề ngay tại TTGDTX',
    gradient: 'from-sky-500 via-cyan-400 to-teal-400',
    emoji: '🚀',
  },
  {
    id: 'slide-3',
    title: 'Bảo chứng bởi Tập đoàn EQuest',
    subtitle: 'Cam kết thực tập & hỗ trợ việc làm ngay khi đang học',
    gradient: 'from-violet-500 via-purple-400 to-fuchsia-400',
    emoji: '🏆',
  },
] as const

export const brandLogos = {
  equest: '/images/logo-equest.png',
  vietmy: '/images/logo-vietmy.png',
  equestAlt: 'EQuest Education Group — The Quest for Excellence',
  vietmyAlt: 'Cao đẳng Việt Mỹ Hà Nội — Thành viên Tập đoàn Giáo dục EQuest',
} as const

export const hero = {
  brandLine: 'CAO ĐẲNG VIỆT MỸ HÀ NỘI - THÀNH VIÊN TẬP ĐOÀN EQUEST',
  subHeadline: 'Hành Trình Kiến Tạo Công Dân Toàn Cầu',
  message:
    'Học Văn Hóa - Nắm Nghề Trong Tay. Xóa bỏ định kiến về Giáo dục thường xuyên (GDTX), mở ra bệ phóng nghề nghiệp vững chắc với lộ trình đào tạo kép ưu việt nhất hiện nay.',
  equestLabel: 'EQUEST',
  schoolLabel: 'CĐ VIỆT MỸ HÀ NỘI',
  stickers: ['GDTX 2025', 'Học song hành', '0đ học phí nghề', 'EQuest Job'],
} as const

export const gdtxAdvantage = {
  title: 'Đừng Lãng Phí 3 Năm Thanh Xuân Chỉ Để Học Thuộc Lòng',
  subtitle: 'Tại sao lại là GDTX + Trung Cấp?',
  cards: [
    {
      id: 'regression',
      title: 'Thế lùi hóa tiến',
      body: 'GDTX không còn là lựa chọn phụ. Việc học văn hóa tại GDTX với chương trình tinh gọn giúp học sinh giảm áp lực thi cử, tập trung tối đa vào việc phát triển kỹ năng mềm và tư duy thực tế.',
      direction: 'left' as const,
    },
    {
      id: 'dual-benefit',
      title: 'Lợi ích kép',
      body: 'Thay vì học xong cấp 3 mới bắt đầu chật vật tìm định hướng, học sinh GDTX được học song song hệ Trung Cấp. Tuổi 18 ra trường, bạn cầm trên tay 2 tấm bằng: THPT và Trung cấp chính quy.',
      direction: 'right' as const,
    },
    {
      id: 'tuition',
      title: 'Đặc quyền Tài chính Tuyệt đối',
      body: 'Hỗ trợ 100% Học phí Trung cấp. Theo Nghị định 238/2025/NĐ-CP, học sinh học nghề được nhà nước cấp bù toàn bộ học phí. Đi học nghề với chi phí 0 đồng — Giảm tải hoàn toàn gánh nặng cho gia đình.',
      direction: 'bottom' as const,
    },
  ],
} as const

export const roadmap = {
  title: 'Lộ Trình Rút Ngắn - Bứt Phá Thành Công Sớm',
  subtitle: 'Lộ Trình Vàng 3.4 Năm',
  milestones: [
    {
      id: 'phase-1',
      label: 'Trạm 1',
      title: 'Giai đoạn chuyên sâu học song hành (3 Năm)',
      description:
        'Học sinh hoàn thành lớp 10, 11, 12 tại TTGDTX. Đồng thời, học chuyên môn nghề hệ Trung cấp và tham gia chương trình độc quyền "Viet My Students Growth". Địa điểm: Ngay tại TTGDTX.',
      duration: '3 năm',
    },
    {
      id: 'phase-2',
      label: 'Trạm 2',
      title: 'Điểm mốc Tốt nghiệp',
      description:
        'Nhận Bằng tốt nghiệp THPT và Bằng Trung cấp. Đủ điều kiện đi làm ngay.',
      duration: 'Tuổi 18',
    },
    {
      id: 'phase-3',
      label: 'Trạm 3',
      title: 'Hoàn thiện Cao đẳng chính quy (0.4 Năm)',
      description:
        'Sau tốt nghiệp THPT, học sinh tiếp tục học khoảng 1 học kỳ để nhận bằng Cao đẳng chính quy tại Cao đẳng Việt Mỹ Hà Nội (Học trực tiếp hoặc trực tuyến).',
      duration: '0.4 năm',
    },
  ],
} as const

export const whyVietMy = {
  title: 'Không Chỉ Là Đi Học, Đó Là Đi Làm Ngay Từ Ghế Nhà Trường',
  subtitle: 'Sức Mạnh Hệ Sinh Thái Việt Mỹ',
  bento: [
    {
      id: 'practice',
      title: 'Thực chiến 70%',
      body: 'Học không lý thuyết suông. Thực hành trên thiết bị hiện đại, case-study thực tế từ doanh nghiệp.',
      size: 'large' as const,
      accent: 'from-sky-200/80 to-cyan-200/60',
      emoji: '⚡',
    },
    {
      id: 'ai',
      title: 'Tiên phong Công nghệ AI',
      body: 'Đưa AI vào học tập (AI Coding, Duolingo, Elsa Speak, AI Tutoring) giúp sinh viên luôn đi trước thời đại.',
      size: 'medium' as const,
      accent: 'from-violet-200/80 to-fuchsia-200/60',
      emoji: '🤖',
    },
    {
      id: 'equest',
      title: 'Bảo chứng bởi EQuest',
      body: 'Trực thuộc Tập đoàn giáo dục EQuest, sinh viên được cam kết hỗ trợ việc làm, thực tập tại các tập đoàn đối tác lớn ngay khi đang học.',
      size: 'medium' as const,
      accent: 'from-amber-200/80 to-yellow-200/60',
      emoji: '🏆',
    },
    {
      id: 'growth',
      title: 'Viet My Students Growth',
      body: 'Chương trình phát triển toàn diện kỹ năng mềm, tư duy nghề nghiệp và định hướng việc làm ngay trong quá trình học.',
      size: 'wide' as const,
      accent: 'from-emerald-200/80 to-teal-200/60',
      emoji: '🚀',
    },
  ],
} as const

export type MajorItem = {
  name: string
  description: string
  emoji: string
  color: string
}

export type MajorView = {
  id: string
  title: string
  subtitle: string
  illustration: 'language' | 'tech' | 'creative' | 'business'
  gradient: string
  backgroundAlt: string
  majors: MajorItem[]
}

export const majorsScrollytelling = {
  title: 'Chọn Đúng Ngành - Nhanh Chóng Trở Thành Chuyên Gia',
  subtitle: '8 Ngành Nghề Tiên Phong',
  views: [
    {
      id: 'view-1',
      title: 'Ngôn ngữ & Khách sạn',
      subtitle: 'Nhóm 1 — Dịch vụ & Giao tiếp quốc tế',
      illustration: 'language' as const,
      gradient: 'from-amber-100 via-orange-50 to-pink-100',
      backgroundAlt: 'Ngôn ngữ và khách sạn — giao thoa văn hóa',
      majors: [
        {
          name: 'Ngoại ngữ chuyên ngành (Anh, Nhật, Hàn, Trung)',
          description:
            'Chuẩn đầu ra quốc tế (TOEIC 450+, JLPT N4, TOPIK I Lv2, HSK 3). Học thực chiến với giáo viên bản ngữ, sẵn sàng làm biên/phiên dịch, hướng dẫn viên, nhân sự FDI.',
          emoji: '🌏',
          color: 'from-sky-400 to-blue-500',
        },
        {
          name: 'Nghiệp vụ Khách sạn',
          description:
            'Bao trọn kỹ năng Nhà hàng, Lễ tân và Bar. Trở thành Host, Bartender/Barista, Giám sát ca tại Khách sạn 3-5 sao, Resort.',
          emoji: '🏨',
          color: 'from-amber-400 to-orange-500',
        },
      ],
    },
    {
      id: 'view-2',
      title: 'CNTT & Digital Marketing',
      subtitle: 'Nhóm 2 — Kinh doanh số & Công nghệ',
      illustration: 'tech' as const,
      gradient: 'from-sky-100 via-blue-50 to-indigo-100',
      backgroundAlt: 'Công nghệ và marketing số',
      majors: [
        {
          name: 'Công nghệ Thông tin',
          description:
            'Lập trình Web với No Code / Low Code, Vận hành mạng lưới CNTT doanh nghiệp, và đặc biệt: Trở thành chuyên gia phát triển sản phẩm với AI Agent Coding.',
          emoji: '💻',
          color: 'from-indigo-400 to-violet-500',
        },
        {
          name: 'Digital Marketing',
          description:
            'Đào tạo nhân sự phòng Marketing, Sale, Hành chính. Ứng dụng số hóa vào phân tích dữ liệu, tự động hóa quy trình kinh doanh và tối ưu chiến dịch quảng cáo.',
          emoji: '📱',
          color: 'from-cyan-400 to-teal-500',
        },
      ],
    },
    {
      id: 'view-3',
      title: 'Kỹ thuật Ô tô & Đồ họa',
      subtitle: 'Nhóm 3 — Kỹ thuật & Sáng tạo',
      illustration: 'creative' as const,
      gradient: 'from-pink-100 via-rose-50 to-violet-100',
      backgroundAlt: 'Kỹ thuật ô tô và thiết kế sáng tạo',
      majors: [
        {
          name: 'Công nghệ Kỹ thuật Ô tô',
          description:
            'Nghề đẻ ra tiền với kỹ năng Bảo dưỡng nhanh, lốp & ắc quy. Đào tạo chăm sóc xe hơi (Detailing) và Tư vấn bán hàng ô tô chuyên nghiệp.',
          emoji: '🚗',
          color: 'from-slate-500 to-slate-700',
        },
        {
          name: 'Thiết kế Đồ họa',
          description:
            'Dựng phim, hoạt họa kỹ xảo, thiết kế quảng cáo, in ấn bao bì, thiết kế giao diện Web/App và Game.',
          emoji: '🎨',
          color: 'from-pink-400 to-rose-500',
        },
      ],
    },
    {
      id: 'view-4',
      title: 'Quản trị Doanh nghiệp & Làm đẹp',
      subtitle: 'Nhóm 4 — Vận hành & Thẩm mỹ',
      illustration: 'business' as const,
      gradient: 'from-emerald-100 via-teal-50 to-cyan-100',
      backgroundAlt: 'Quản trị doanh nghiệp và làm đẹp',
      majors: [
        {
          name: 'Quản trị Doanh nghiệp',
          description:
            'Đào tạo nhân sự phòng Marketing, Sale, Hành chính. Ứng dụng AI trong vận hành doanh nghiệp và quản trị hiện đại.',
          emoji: '📊',
          color: 'from-emerald-400 to-green-500',
        },
        {
          name: 'Chăm sóc Sắc đẹp',
          description:
            'Làm chủ nghề Spa, Trang điểm cô dâu/sự kiện, Phun xăm thẩm mỹ, Nail & Nối mi cao cấp.',
          emoji: '💅',
          color: 'from-fuchsia-400 to-pink-500',
        },
      ],
    },
  ] satisfies MajorView[],
} as const

export const b2bPartnership = {
  title: 'Hợp Tác Chiến Lược - Nâng Tầm Giáo Dục Địa Phương',
  subtitle: 'Dành Riêng Cho Đối Tác B2B — Mạng Lưới TTGDTX',
  roles: {
    gdtx: {
      title: 'TTGDTX',
      items: [
        'Quản lý nề nếp & kỷ luật học tập',
        'Đảm bảo cơ sở vật chất tại địa phương',
        'Giảng dạy chương trình văn hóa THPT',
        'Phối hợp tuyển sinh & chăm sóc học viên',
      ],
    },
    vietmy: {
      title: 'Cao đẳng Việt Mỹ Hà Nội',
      items: [
        'Đảm nhiệm toàn bộ chất lượng chuyên môn nghề',
        'Chuẩn hóa đầu ra theo yêu cầu doanh nghiệp',
        'Hỗ trợ thực tập & cam kết việc làm EQuest',
        'Liên thông Cao đẳng chính quy sau tốt nghiệp',
      ],
    },
  },
  mutualBenefit:
    'Vai trò tương hỗ: TTGDTX quản lý nề nếp, cơ sở vật chất và dạy văn hóa. Cao đẳng Việt Mỹ đảm nhiệm toàn bộ chất lượng chuyên môn nghề và đầu ra.',
  transparency:
    'Cơ chế minh bạch: Phân bổ chi phí quản lý, tuyển sinh và phát triển mạng lưới rõ ràng, hỗ trợ tối đa cho các Trung tâm.',
} as const

export const footerCta = {
  title: 'Tương Lai Không Thể Chờ Đợi!',
  studentCta: 'Đăng ký tư vấn (Học sinh/Phụ huynh)',
  partnerCta: 'Tải Hồ sơ năng lực (Lãnh đạo TTGDTX)',
  partnerCtaUrl: '#',
  contact: {
    address: 'Tòa DinhLe, số 168 Trịnh Văn Bô, Xuân Phương, Hà Nội',
    hotline: '0247 305 1212 - 0982 856 648',
    phones: ['0247 305 1212', '0982 856 648'],
  },
  form: {
    nameLabel: 'Họ và tên',
    phoneLabel: 'Số điện thoại',
    roleLabel: 'Bạn là',
    roleOptions: [
      { value: 'student', label: 'Học sinh' },
      { value: 'parent', label: 'Phụ huynh' },
      { value: 'gdtx-leader', label: 'Lãnh đạo TTGDTX' },
    ],
    majorLabel: 'Ngành quan tâm',
    submitLabel: 'Gửi đăng ký tư vấn',
    successMessage: 'Cảm ơn bạn! Đội ngũ tư vấn sẽ liên hệ trong 24 giờ.',
  },
} as const

export const majorOptions = [
  'Ngoại ngữ chuyên ngành',
  'Nghiệp vụ Khách sạn',
  'Công nghệ Kỹ thuật Ô tô',
  'Thiết kế Đồ họa',
  'Chăm sóc Sắc đẹp',
  'Công nghệ Thông tin',
  'Quản trị Doanh nghiệp',
  'Digital Marketing',
] as const
