import { createClient } from '@sanity/client';
import { createImageUrlBuilder, type SanityImageSource } from '@sanity/image-url';

export const sanityClient = createClient({
  projectId: '5bwvu19i', // Thay bằng Project ID của bạn trong sanity.config.ts
  dataset: 'production',
  useCdn: true,
  apiVersion: '2026-07-28', // a static UTC date string
});

const builder = createImageUrlBuilder(sanityClient);

export function urlFor(source: SanityImageSource) {
  return builder.image(source);
}

export type ProductCategoryKey = 'wall' | 'cassette' | 'multi';

export interface ProductItem {
  id: number;
  _id?: string;
  code: string;
  name: string;
  category: ProductCategoryKey;
  categoryLabel: string;
  power: string;
  price: number;
  oldPrice: number;
  badge: string;
  isInverter: boolean;
  noise: string;
  features: string;
  imageUrl?: string;
}

export interface HeroSlideItem {
  badge: string;
  titleHtml: string;
}

export interface TestimonialItem {
  name: string;
  location: string;
  quote: string;
  avatarUrl: string;
  fallbackText: string;
  rating: number;
}

export interface NewsArticleItem {
  title: string;
  tag: string;
  tagColorClass: string;
  date: string;
  imageUrl: string;
  fallbackText: string;
  slug?: string;
}

export function formatVND(amount: number): string {
  return `${amount.toLocaleString('vi-VN')}₫`;
}