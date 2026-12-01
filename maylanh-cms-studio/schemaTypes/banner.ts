export default {
  name: 'banner',
  title: 'Banner Trang Chủ',
  type: 'document',
  fields: [
    { name: 'title', title: 'Tiêu đề chính', type: 'string' },
    { name: 'subtitle', title: 'Tiêu đề phụ (Ví dụ: Công nghệ Nhật Bản)', type: 'string' },
    { name: 'description', title: 'Mô tả ngắn', type: 'text' },
    { name: 'buttonText', title: 'Chữ trên nút', type: 'string' },
    { name: 'buttonLink', title: 'Đường dẫn nút', type: 'string' },
    { name: 'image', title: 'Hình nền banner', type: 'image', options: { hotspot: true } }
  ]
}