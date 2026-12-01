import type {
  HeroSlideItem,
  NewsArticleItem,
  ProductItem,
  TestimonialItem,
} from '../lib/sanity';

export const DEFAULT_HERO_SLIDES: HeroSlideItem[] = [
  {
    badge: 'MÁY LẠNH MITSUBISHI ELECTRIC',
    titleHtml:
      'Công nghệ Nhật Bản <br class="hidden sm:inline"><span class="text-[#0B2239]">Cho không gian sống lý tưởng</span>',
  },
  {
    badge: 'DÒNG INVERTER THẾ HỆ MỚI',
    titleHtml:
      'Siêu tiết kiệm điện năng <br class="hidden sm:inline"><span class="text-[#0B2239]">Vận hành êm ái chỉ từ 18dB</span>',
  },
  {
    badge: 'MÀNG LỌC PLASMA QUAD PLUS',
    titleHtml:
      'Kháng khuẩn 99% bụi mịn <br class="hidden sm:inline"><span class="text-[#0B2239]">Bảo vệ bầu không khí gia đình</span>',
  },
];

export const DEFAULT_PRODUCTS: ProductItem[] = [
  {
    id: 1,
    code: 'MSY-JW25VF',
    name: 'Mitsubishi Electric Inverter 1.0 HP MSY-JW25VF',
    category: 'wall',
    categoryLabel: 'Máy lạnh treo tường',
    power: '1.0 HP (9.000 BTU)',
    price: 9490000,
    oldPrice: 10890000,
    badge: 'Bán chạy',
    isInverter: true,
    noise: 'Siêu êm 18 dB(A)',
    features: 'PAM Inverter • Lớp phủ kép • Siêu êm 18dB',
  },
  {
    id: 2,
    code: 'MSY-JW35VF',
    name: 'Mitsubishi Electric Inverter 1.5 HP MSY-JW35VF',
    category: 'wall',
    categoryLabel: 'Máy lạnh treo tường',
    power: '1.5 HP (12.000 BTU)',
    price: 11690000,
    oldPrice: 13200000,
    badge: 'Tiết kiệm 5★',
    isInverter: true,
    noise: 'Siêu êm 19 dB(A)',
    features: 'Fast Cooling • Màng lọc kháng khuẩn Enzyme',
  },
  {
    id: 3,
    code: 'MSZ-HL25VA',
    name: 'Mitsubishi Electric 2 Chiều Inverter 1.0 HP MSZ-HL25VA',
    category: 'wall',
    categoryLabel: 'Máy lạnh treo tường',
    power: '1.0 HP (9.000 BTU)',
    price: 12490000,
    oldPrice: 13900000,
    badge: '2 Chiều Lạnh/Sưởi',
    isInverter: true,
    noise: 'Siêu êm 19 dB(A)',
    features: 'Làm lạnh & sưởi ấm 4 mùa • Econo Cool',
  },
  {
    id: 4,
    code: 'MSY-JP50VF',
    name: 'Mitsubishi Electric Inverter 2.0 HP MSY-JP50VF',
    category: 'wall',
    categoryLabel: 'Máy lạnh treo tường',
    power: '2.0 HP (18.000 BTU)',
    price: 17890000,
    oldPrice: 19800000,
    badge: 'Phòng lớn 30m²',
    isInverter: true,
    noise: 'Êm ái 26 dB(A)',
    features: 'Luồng gió thổi xa 12m • Tiết kiệm điện 5★',
  },
  {
    id: 5,
    code: 'PL-M18BAK',
    name: 'Mitsubishi Electric Âm Trần Cassette 2.0 HP PL-M18BAK',
    category: 'cassette',
    categoryLabel: 'Máy lạnh âm trần',
    power: '2.0 HP (18.000 BTU)',
    price: 23900000,
    oldPrice: 26200000,
    badge: 'Âm trần 4 hướng',
    isInverter: true,
    noise: 'Êm ái 28 dB(A)',
    features: 'Thổi gió 360° • Thiết kế mặt nạ siêu mỏng',
  },
  {
    id: 6,
    code: 'PL-2.5EA',
    name: 'Mitsubishi Electric Âm Trần Cassette 2.5 HP PL-2.5EA',
    category: 'cassette',
    categoryLabel: 'Máy lạnh âm trần',
    power: '2.5 HP (24.000 BTU)',
    price: 26500000,
    oldPrice: 28900000,
    badge: 'Thương mại',
    isInverter: true,
    noise: 'Êm ái 29 dB(A)',
    features: 'Thổi gió 360° • Cảm biến 3D i-See Sensor',
  },
  {
    id: 7,
    code: 'MXZ-3F54VF',
    name: 'Hệ Thống Multi Mitsubishi Electric MXZ-3F54VF',
    category: 'multi',
    categoryLabel: 'Hệ thống Multi',
    power: '2.0 HP - Kết nối 3 dàn lạnh',
    price: 31900000,
    oldPrice: 35000000,
    badge: 'Chung cư cao cấp',
    isInverter: true,
    noise: 'Vận hành ổn định',
    features: '1 dàn nóng 3 phòng • Tiết kiệm diện tích ban công',
  },
  {
    id: 8,
    code: 'MXZ-4E72VA',
    name: 'Hệ Thống Multi Mitsubishi Electric MXZ-4E72VA',
    category: 'multi',
    categoryLabel: 'Hệ thống Multi',
    power: '3.0 HP - Kết nối 4 dàn lạnh',
    price: 41500000,
    oldPrice: 44900000,
    badge: 'Biệt thự / Penthouse',
    isInverter: true,
    noise: 'PAM Inverter kép',
    features: 'Kết nối linh hoạt treo tường & âm trần',
  },
];

export const DEFAULT_TESTIMONIALS: TestimonialItem[] = [
  {
    name: 'Anh Nguyễn Văn Hùng',
    location: 'Hà Nội',
    quote:
      'Máy lạnh Mitsubishi Electric làm lạnh rất nhanh, chạy cực kỳ êm vào ban đêm và hóa đơn tiền điện giảm rõ rệt so với máy cũ.',
    avatarUrl:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    fallbackText: 'VH',
    rating: 5,
  },
  {
    name: 'Chị Trần Thị Mai',
    location: 'Đà Nẵng',
    quote:
      'Thiết kế dàn lạnh sang trọng, hợp nội thất chung cư. Luồng gió dịu nhẹ không gây khô da hay lạnh buốt, gia đình có trẻ nhỏ rất yên tâm.',
    avatarUrl:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
    fallbackText: 'TM',
    rating: 5,
  },
  {
    name: 'Anh Lê Minh Tuấn',
    location: 'TP. Hồ Chí Minh',
    quote:
      'Tôi đã dùng máy lạnh Mitsubishi Electric nhiều năm, chất lượng luôn ổn định và bền bỉ. Tư vấn qua Zalo nhanh chóng, chọn đúng công suất phòng.',
    avatarUrl:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
    fallbackText: 'MT',
    rating: 5,
  },
];

export const DEFAULT_NEWS: NewsArticleItem[] = [
  {
    title: 'Ưu đãi mùa hè – Chọn mua máy lạnh Mitsubishi Electric nhận quà tặng hấp dẫn',
    tag: 'Khuyến mãi',
    tagColorClass: 'bg-mitsu-red text-white',
    date: '15/06/2025',
    imageUrl:
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80',
    fallbackText: 'Khuyen+Mai+He',
  },
  {
    title: 'Công nghệ Inverter – Giải pháp tiết kiệm điện hiệu quả cho gia đình',
    tag: 'Kiến thức',
    tagColorClass: 'bg-emerald-600 text-white',
    date: '10/06/2025',
    imageUrl:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80',
    fallbackText: 'Cong+Nghe+Inverter',
  },
  {
    title: 'Bí quyết chọn công suất máy lạnh phù hợp với diện tích phòng',
    tag: 'Tư vấn',
    tagColorClass: 'bg-sky-600 text-white',
    date: '05/06/2025',
    imageUrl:
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=600&q=80',
    fallbackText: 'Chon+Cong+Suat',
  },
  {
    title: 'Tại sao nên chọn máy lạnh Mitsubishi Electric cho gia đình Việt?',
    tag: 'Tin tức',
    tagColorClass: 'bg-slate-800 text-white',
    date: '28/05/2025',
    imageUrl:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=600&q=80',
    fallbackText: 'Mitsubishi+Electric',
  },
];