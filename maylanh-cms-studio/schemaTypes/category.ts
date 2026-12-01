export default {
  name: 'category',
  title: 'Danh mục sản phẩm',
  type: 'document',
  fields: [
    { name: 'title', title: 'Tên danh mục', type: 'string' },
    { name: 'slug', title: 'Slug (URL)', type: 'slug', options: { source: 'title' } },
    { name: 'description', title: 'Mô tả ngắn', type: 'text' },
    { name: 'image', title: 'Hình ảnh danh mục', type: 'image', options: { hotspot: true } }
  ]
}