import type { Metadata } from "next";
import { INITIAL_REVIEWS, computeReviewStats } from "@/data/reviews";
import { HeroLabClient } from "@/components/HeroLabClient";

export const metadata: Metadata = {
  title: "آزمایشگاه مقایسه ۱۰ چیدمان لندینگ موبایل | انرژی ماساژ",
  description: "صفحه خصوصی مقایسه ۱۰ طرح لندینگ موبایل برای انتخاب بهترین UI/UX",
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function HeroLabPage() {
  const stats = computeReviewStats(INITIAL_REVIEWS);
  return <HeroLabClient ratingFormatted={stats.formatted} />;
}
