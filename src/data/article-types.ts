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

export interface ArticleSource {
  label: string;
  detail: string;
}

export interface ArticleItem {
  slug: string;
  category: string;
  catId: "h30" | "h60" | "h90" | "spec" | "facial" | "extra";
  readTime: string;
  readMinutes: number;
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
   * باکس پاسخ سریع ویژه سئوی هوش مصنوعی (GEO/AEO) و Google AI Overviews + Speakable Schema
   */
  quickAnswer: {
    summary: string;
    keyFacts: string[];
  };
  sections: ArticleSection[];
  /**
   * باکس ایمنی و موارد منع (مهم برای E-E-A-T پزشکی و سلامت در گوگل و هوش مصنوعی)
   */
  safetyBox?: {
    title: string;
    items: string[];
  };
  /**
   * منابع علمی و مرجع مورد استناد در مقاله
   */
  sources: ArticleSource[];
  faqs: { q: string; a: string }[];
  relatedServiceSlugs: string[];
  relatedArticleSlugs?: string[];
}
