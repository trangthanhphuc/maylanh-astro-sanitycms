import { createClient } from '@sanity/client';
import imageUrlBuilder from '@sanity/image-url';

export const sanityClient = createClient({
  projectId: '5bwvu19i', // Thay bằng Project ID của bạn trong sanity.config.ts
  dataset: 'production',
  useCdn: true,
  apiVersion: '2026-07-28', // a static UTC date string
});

const builder = imageUrlBuilder(sanityClient);

export function urlFor(source: any) {
  return builder.image(source);
}