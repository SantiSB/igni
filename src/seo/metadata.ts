import { site } from '../config/site';

export interface PageMetadata {
  title: string;
  description: string;
  image?: { src: ImageMetadata; alt: string };
  index?: boolean;
}

export function canonicalUrl(pathname: string) {
  return new URL(pathname, site.origin).href;
}
