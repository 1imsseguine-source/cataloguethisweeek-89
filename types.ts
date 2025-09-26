
export interface Article {
  slug: string;
  title: string;
  publishDate: string;
  category: string;
  country: 'UK' | 'ZA';
  intro: string;
  content: string; // This will be HTML content
  metaDescription: string;
  keywords: string;
}
