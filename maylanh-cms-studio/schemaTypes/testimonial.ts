export default {
  name: 'testimonial',
  title: 'Đánh giá khách hàng',
  type: 'document',
  fields: [
    { name: 'name', title: 'Họ tên khách hàng', type: 'string' },
    { name: 'location', title: 'Địa chỉ / Khu vực', type: 'string' },
    { name: 'quote', title: 'Nội dung đánh giá', type: 'text' },
    { name: 'rating', title: 'Số sao (1-5)', type: 'number', validation: (Rule: any) => Rule.min(1).max(5) },
    { name: 'avatar', title: 'Ảnh đại diện', type: 'image', options: { hotspot: true } }
  ]
}