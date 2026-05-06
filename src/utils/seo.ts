export interface SEOProps {
  lang: 'en' | 'zh';
  title: string;
  description: string;
  canonical?: string;
  image?: string;
  type?: 'website' | 'article' | 'product';
  publishedTime?: string;
  tags?: string[];
  noindex?: boolean;
  alternateUrls?: { en: string; zh: string };
}

export function getSEOOgImage(baseUrl: string): string {
  return `${baseUrl}/images/logo.png`;
}
