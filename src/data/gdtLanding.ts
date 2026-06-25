import type { LucideIcon } from 'lucide-react'
import {
  Car,
  Globe2,
  Hotel,
  Megaphone,
  Palette,
  Scissors,
  Server,
  Briefcase,
} from 'lucide-react'

export type Major = {
  id: string
  name: string
  shortDescription: string
  highlights: string[]
  image: string
  imageAlt: string
  icon: LucideIcon
  hasAiIntegration: boolean
}

export type Advantage = {
  id: string
  title: string
  description: string
  stat: string
  icon: LucideIcon
}

export const siteMeta = {
  school: 'Trường Cao đẳng Việt Mỹ Hà Nội',
  program: 'Liên kết đào tạo GDTX',
  heroHeadline: 'Học Văn Hóa - Nắm Nghề Trong Tay.',
  heroSubheadline: 'Tương Lai Bắt Đầu Từ Hôm Nay.',
  heroImage:
    'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80',
  heroImageAlt:
    'Nhóm sinh viên năng động trong môi trường học tập hiện đại',
} as const

export const pathwayAdvantages: Advantage[] = [
  {
    id: 'fast-track',
    title: 'Lộ trình siêu tốc 3.4 năm',
    description:
      '3 năm hoàn thành Văn hóa THPT & Trung cấp, chỉ thêm 0.4 năm liên thông lấy bằng Cao đẳng chính quy.',
    stat: '3 + 0.4 năm',
    icon: Briefcase,
  },
  {
    id: 'tuition-support',
    title: 'Hỗ trợ 100% học phí nghề',
    description:
      'Học sinh được Nhà nước hỗ trợ 100% học phí hệ Trung cấp — giảm áp lực tài chính cho gia đình.',
    stat: '100%',
    icon: Megaphone,
  },
]

export const majors: Major[] = [
  {
    id: 'hotel',
    name: 'Nghiệp vụ Khách sạn',
    shortDescription: 'Nhà hàng, Lễ tân, Bar — thực hành chuẩn môi trường dịch vụ 5 sao.',
    highlights: ['Nhà hàng', 'Lễ tân', 'Bar'],
    image:
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Sinh viên thực hành dịch vụ khách sạn',
    icon: Hotel,
    hasAiIntegration: true,
  },
  {
    id: 'automotive',
    name: 'Công nghệ Kỹ thuật Ô tô',
    shortDescription: 'Bảo dưỡng, chăm sóc xe và kỹ năng bán hàng chuyên nghiệp.',
    highlights: ['Bảo dưỡng', 'Chăm sóc xe', 'Bán hàng'],
    image:
      'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Sinh viên thực hành kỹ thuật ô tô',
    icon: Car,
    hasAiIntegration: true,
  },
  {
    id: 'graphic-design',
    name: 'Thiết kế Đồ họa',
    shortDescription: 'In ấn, ứng dụng thiết kế, nhiếp ảnh và video sáng tạo.',
    highlights: ['In ấn', 'Ứng dụng', 'Nhiếp ảnh/Video'],
    image:
      'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Sinh viên thiết kế đồ họa trên máy tính',
    icon: Palette,
    hasAiIntegration: true,
  },
  {
    id: 'beauty',
    name: 'Chăm sóc Sắc đẹp',
    shortDescription: 'Spa, trang điểm, nail — kỹ năng thực chiến ngay tại xưởng thực hành.',
    highlights: ['Spa', 'Trang điểm', 'Nail'],
    image:
      'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Sinh viên thực hành chăm sóc sắc đẹp',
    icon: Scissors,
    hasAiIntegration: false,
  },
  {
    id: 'it',
    name: 'Công nghệ Thông tin',
    shortDescription: 'CNTT doanh nghiệp, lập trình Web Low-code và AI Coding.',
    highlights: ['CNTT doanh nghiệp', 'Web Low-code', 'AI Coding'],
    image:
      'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Sinh viên lập trình và học AI',
    icon: Server,
    hasAiIntegration: true,
  },
  {
    id: 'business',
    name: 'Quản trị Doanh nghiệp',
    shortDescription: 'Hành chính, bán hàng và vai trò chuyên viên AI trong doanh nghiệp.',
    highlights: ['Hành chính', 'Bán hàng', 'Chuyên viên AI'],
    image:
      'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Sinh viên thảo luận quản trị doanh nghiệp',
    icon: Briefcase,
    hasAiIntegration: true,
  },
  {
    id: 'languages',
    name: 'Ngoại ngữ Chuyên ngành',
    shortDescription: 'Anh, Nhật, Hàn, Trung — ứng dụng Duolingo, Elsa trong lộ trình học.',
    highlights: ['Tiếng Anh', 'Nhật/Hàn/Trung', 'Duolingo & Elsa'],
    image:
      'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Sinh viên học ngoại ngữ chuyên ngành',
    icon: Globe2,
    hasAiIntegration: true,
  },
  {
    id: 'digital-marketing',
    name: 'Digital Marketing',
    shortDescription: 'Chiến lược số, nội dung và quảng cáo đa kênh cho thị trường hiện đại.',
    highlights: ['Content', 'Social Ads', 'Analytics'],
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Sinh viên phân tích chiến dịch marketing số',
    icon: Megaphone,
    hasAiIntegration: true,
  },
]

export const motivationalQuotes = [
  'Mỗi ngày học là một bước gần hơn tới tương lai bạn chọn.',
  'Văn hóa vững vàng — nghề nghiệp sẵn sàng — cơ hội rộng mở.',
  'GDTX × Việt Mỹ: nơi ước mơ được trang bị bằng kỹ năng thực chiến.',
] as const

export const b2bPartnership = {
  cultureTitle: 'Văn hóa GDTX',
  careerTitle: 'Nghề nghiệp Việt Mỹ',
  benefits: [
    'Tối ưu chi phí đào tạo cho trung tâm',
    'Nâng tầm chất lượng giáo dục thường xuyên',
    'Lộ trình rõ ràng, bằng cấp chính quy',
  ],
} as const
