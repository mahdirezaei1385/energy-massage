export interface ArticleTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: ArticleTable;
  tip?: string;
}

export interface ArticleItem {
  slug: string;
  category: string;
  catId: "h30" | "h60" | "h90" | "spec" | "facial" | "extra";
  readTime: string;
  publishedAt: string; // ISO date
  updatedAt: string; // ISO date
  persianDate: string;
  title: string;
  seoTitle: string;
  excerpt: string;
  keywords: string[];
  image: string;
  imageAlt: string;
  /**
   * باکس پاسخ سریع ویژه سئوی هوش مصنوعی (GEO/AEO) و Google AI Overviews
   */
  quickAnswer: {
    summary: string;
    keyFacts: string[];
  };
  sections: ArticleSection[];
  faqs: { q: string; a: string }[];
  relatedServiceSlugs: string[];
}
