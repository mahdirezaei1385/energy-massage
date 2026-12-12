import { NextResponse } from "next/server";
import { INITIAL_REVIEWS, computeReviewStats } from "@/data/reviews";
import {
  appendReview,
  getPendingReviews,
  notifyReception,
} from "@/lib/storage";

export async function GET() {
  const stored = await getPendingReviews();
  const approved = stored
    .filter((r) => r.status === "approved")
    .map((r) => ({
      id: r.id,
      name: r.name,
      role: "مراجعه‌کننده",
      service: "نظر تاییدشده",
      stars: r.stars,
      text: r.text,
      date: new Intl.DateTimeFormat("fa-IR", {
        timeZone: "Asia/Tehran",
      }).format(new Date(r.createdAt)),
    }));

  const all = [...approved, ...INITIAL_REVIEWS];
  return NextResponse.json({
    reviews: all,
    stats: computeReviewStats(all),
  });
}

export async function POST(request: Request) {
  let body: { name?: string; text?: string; stars?: number };
  try {
    body = (await request.json()) as {
      name?: string;
      text?: string;
      stars?: number;
    };
  } catch {
    return NextResponse.json(
      { error: "فرمت اطلاعات نامعتبر است." },
      { status: 400 }
    );
  }

  const name = (body.name || "").trim();
  const text = (body.text || "").trim();
  const stars = Math.min(5, Math.max(1, Math.round(Number(body.stars) || 5)));

  if (name.length < 3 || name.length > 60) {
    return NextResponse.json(
      { error: "لطفاً نام خود را وارد کنید (حداقل ۳ حرف)." },
      { status: 400 }
    );
  }
  if (text.length < 10 || text.length > 400) {
    return NextResponse.json(
      { error: "لطفاً نظر خود را کامل‌تر بنویسید (بین ۱۰ تا ۴۰۰ حرف)." },
      { status: 400 }
    );
  }

  const review = {
    id: `rev-${Date.now()}`,
    createdAt: new Date().toISOString(),
    name,
    stars,
    text,
    status: "pending" as const,
  };

  await appendReview(review);

  const escapeHtml = (s: string) =>
    s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  await notifyReception({
    title: `نظر جدید از ${name} (${stars}/5)`,
    plainText: `⭐ نظر جدید در سایت انرژی ماساژ\n👤 ${name} (${stars} از ۵)\n💬 ${text}\n\nبرای نمایش عمومی، وضعیت را در فایل data/reviews.json به approved تغییر دهید.`,
    htmlText: `⭐ <b>نظر جدید در سایت انرژی ماساژ</b>\n👤 ${escapeHtml(name)} (${stars}/5)\n💬 ${escapeHtml(text)}\n<i>برای نمایش عمومی، وضعیت را در فایل data/reviews.json به approved تغییر دهید.</i>`,
  });

  return NextResponse.json(
    {
      ok: true,
      message:
        "نظر شما با موفقیت ثبت شد و پس از بررسی مدیریت در سایت نمایش داده می‌شود؛ سپاس از همراهی شما.",
    },
    { status: 201 }
  );
}
