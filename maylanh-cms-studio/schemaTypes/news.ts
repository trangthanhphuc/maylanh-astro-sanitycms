export default {
  name: 'news',
  title: 'Tin tức & Sự kiện',
  type: 'document',
  fields: [
    { name: 'title', title: 'Tiêu đề bài viết', type: 'string' },
    { name: 'slug', title: 'Slug', type: 'slug', options: { source: 'title' } },
    { name: 'publishedAt', title: 'Ngày đăng', type: 'date' },
    { name: 'excerpt', title: 'Mô tả ngắn', type: 'text' },
    { name: 'mainImage', title: 'Ảnh đại diện', type: 'image', options: { hotspot: true } }
  ]
}