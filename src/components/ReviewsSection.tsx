"use client";

import { useRef, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Loader2,
  MessageCircle,
  Quote,
  Send,
  Star,
} from "lucide-react";
import { computeReviewStats, type ReviewItem } from "@/data/reviews";
import { faNum } from "@/lib/format";

const INITIAL_DESKTOP_COUNT = 8;

export function ReviewsSection({
  initialReviews,
}: {
  initialReviews: ReviewItem[];
}) {
  const [showAllDesktop, setShowAllDesktop] = useState(false);
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [stars, setStars] = useState(5);
  const [err, setErr] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const stats = computeReviewStats(initialReviews);

  const scrollMobile = (dir: "prev" | "next") => {
    const el = mobileTrackRef.current;
    if (!el) return;
    const step = el.clientWidth * 0.84;
    // در RTL، اسکرول به چپ (مقدار منفی) آیتم بعدی را نمایش می‌دهد
    el.scrollBy({
      left: dir === "next" ? -step : step,
      behavior: "smooth",
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanText = text.trim();
    if (cleanName.length < 3) {
      setErr("لطفاً نام خود را وارد کنید (حداقل ۳ حرف).");
      return;
    }
    if (cleanText.length < 10) {
      setErr("لطفاً تجربه خود را کامل‌تر بنویسید (حداقل ۱۰ حرف).");
      return;
    }

    setErr(null);
    setSuccessMsg(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: cleanName, text: cleanText, stars }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErr(data.error || "خطا در ثبت نظر؛ لطفاً مجدد تلاش کنید.");
        return;
      }
      setName("");
      setText("");
      setStars(5);
      setSuccessMsg(data.message);
    } catch {
      setErr("خطا در ارتباط با سرور؛ لطفاً مجدد تلاش کنید.");
    } finally {
      setSubmitting(false);
    }
  };

  const inputCls =
    "w-full rounded-xl border border-[#E2DDD2] bg-[#FDFCF9] px-3 py-2 text-[12.5px] text-[#162419] outline-none transition placeholder:text-[11.5px] placeholder:text-[#526155]/50 focus:border-[#60755C] focus:ring-2 focus:ring-[#60755C]/20 sm:px-3.5 sm:py-2.5 sm:text-[13px] sm:placeholder:text-[12px]";

  const desktopReviews = showAllDesktop
    ? initialReviews
    : initialReviews.slice(0, INITIAL_DESKTOP_COUNT);

  return (
    <div>
      <p className="mt-2 text-center text-[12px] font-bold text-[#60755C] sm:text-[13px]">
        میانگین رضایت مراجعه‌کنندگان:{" "}
        <span dir="ltr" className="ltr-num font-black text-[#1F3825]">
          {stats.formatted}
        </span>{" "}
        از ۵ در بخش‌های بانوان و آقایان
      </p>

      {/* نسخه موبایل: اسلایدر افقی روان با دکمه‌های ورق زدن */}
      <div className="mt-5 sm:hidden">
        <div
          ref={mobileTrackRef}
          className="tabs-scroll -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2"
        >
          {initialReviews.map((r) => (
            <article
              key={r.id}
              className="flex w-[84%] shrink-0 snap-center flex-col rounded-2xl border border-[#E2DDD2] bg-white p-4 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <span
                  className="flex gap-0.5"
                  aria-label={`امتیاز ${faNum(r.stars)} از ۵`}
                >
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star
                      key={i}
                      size={13}
                      className={
                        i < r.stars
                          ? "fill-[#C2A477] text-[#C2A477]"
                          : "text-[#E2DDD2]"
                      }
                    />
                  ))}
                </span>
                <Quote size={17} className="text-[#C2A477]/35" />
              </div>
              <p className="mt-2.5 flex-1 text-[12px] leading-[1.95] text-[#526155]">
                «{r.text}»
              </p>
              <div className="mt-3 flex items-center justify-between border-t border-[#EFECE4] pt-2.5">
                <div>
                  <div className="text-[12.5px] font-extrabold text-[#162419]">
                    {r.name}
                  </div>
                  <div className="mt-0.5 text-[10px] text-[#526155]">
                    {r.service} • {r.role}
                  </div>
                </div>
                <span
                  dir="ltr"
                  className="ltr-num text-[9.5px] text-[#526155]/70"
                >
                  {r.date}
                </span>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-2.5 flex items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={() => scrollMobile("prev")}
            aria-label="نظر قبلی"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D8D2C2] bg-white text-[#1F3825] shadow-sm active:scale-95"
          >
            <ChevronRight size={16} />
          </button>
          <span className="text-[10.5px] font-bold text-[#526155]">
            برای دیدن نظرات بیشتر ورق بزنید
          </span>
          <button
            type="button"
            onClick={() => scrollMobile("next")}
            aria-label="نظر بعدی"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D8D2C2] bg-white text-[#1F3825] shadow-sm active:scale-95"
          >
            <ChevronLeft size={16} />
          </button>
        </div>
      </div>

      {/* نسخه تبلت و دسکتاپ: شبکه منظم ۴ ستونه با دکمه نمایش بیشتر */}
      <div className="mt-8 hidden sm:block">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {desktopReviews.map((r) => (
            <article
              key={r.id}
              className="card-in flex flex-col rounded-2xl border border-[#E2DDD2] bg-white p-4 shadow-sm transition hover:border-[#C2A477]/60"
            >
              <div className="flex items-center justify-between">
                <span
                  className="flex gap-0.5"
                  aria-label={`امتیاز ${faNum(r.stars)} از ۵`}
                >
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star
                      key={i}
                      size={12}
                      className={
                        i < r.stars
                          ? "fill-[#C2A477] text-[#C2A477]"
                          : "text-[#E2DDD2]"
                      }
                    />
                  ))}
                </span>
                <Quote size={17} className="text-[#C2A477]/35" />
              </div>
              <p className="mt-2.5 flex-1 text-[12px] leading-6 text-[#526155]">
                «{r.text}»
              </p>
              <div className="mt-3 flex items-end justify-between gap-2 border-t border-[#EFECE4] pt-2.5">
                <div>
                  <div className="text-[12.5px] font-extrabold text-[#162419]">
                    {r.name}
                  </div>
                  <div className="mt-0.5 text-[10px] text-[#526155]">
                    {r.service} • {r.role}
                  </div>
                </div>
                <span
                  dir="ltr"
                  className="ltr-num text-[9.5px] text-[#526155]/65"
                >
                  {r.date}
                </span>
              </div>
            </article>
          ))}
        </div>

        {initialReviews.length > INITIAL_DESKTOP_COUNT && (
          <div className="mt-6 text-center">
            <button
              type="button"
              onClick={() => setShowAllDesktop((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#D8D2C2] bg-white px-6 py-2.5 text-[12.5px] font-extrabold text-[#1F3825] shadow-sm transition hover:border-[#1F3825] hover:bg-[#1F3825] hover:text-[#F8F6F1]"
            >
              {showAllDesktop ? "نمایش نظرات کمتر" : "مشاهده نظرات بیشتر"}
              <ChevronDown
                size={15}
                className={`transition-transform duration-300 ${
                  showAllDesktop ? "rotate-180" : ""
                }`}
              />
            </button>
          </div>
        )}
      </div>

      {/* فرم ثبت نظر */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="mx-auto mt-6 max-w-xl rounded-2xl border border-[#E2DDD2] bg-white p-4 shadow-sm sm:mt-8 sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
          <h3 className="flex items-center gap-1.5 text-[13px] font-extrabold text-[#162419] sm:text-[14px]">
            <MessageCircle size={15} className="shrink-0 text-[#60755C]" />
            تجربه خود از انرژی ماساژ را بنویسید
          </h3>
          <div className="flex items-center gap-1">
            <span className="text-[10.5px] font-bold text-[#526155]">
              امتیاز:
            </span>
            <div className="flex gap-0.5">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setStars(n)}
                  aria-label={`امتیاز ${faNum(n)} از ۵`}
                  className="p-0.5"
                >
                  <Star
                    size={16}
                    className={`transition ${
                      n <= stars
                        ? "fill-[#C2A477] text-[#C2A477]"
                        : "text-[#D8D2C2] hover:text-[#C2A477]/60"
                    }`}
                  />
                </button>
              ))}
            </div>
            <span className="whitespace-nowrap text-[10.5px] font-black text-[#A9885C]">
              {faNum(stars)} از ۵
            </span>
          </div>
        </div>

        <div className="mt-3 grid gap-2.5 sm:grid-cols-[170px_1fr]">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="نام شما"
            className={inputCls}
          />
          <textarea
            rows={2}
            maxLength={400}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="تجربه‌تان از کیفیت ماساژ، بهداشت فضا و برخورد تیم..."
            className={`${inputCls} resize-none leading-6`}
          />
        </div>

        {err && (
          <p className="mt-2 flex items-center gap-1 text-[11px] font-bold text-[#A8442E]">
            <AlertCircle size={13} />
            {err}
          </p>
        )}
        {successMsg && (
          <p className="mt-2 flex items-center gap-1.5 rounded-xl bg-[#EFECE4] px-3 py-2 text-[11.5px] font-bold text-[#1F3825]">
            <CheckCircle2 size={14} className="shrink-0 text-[#60755C]" />
            {successMsg}
          </p>
        )}

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <p className="text-[10px] leading-5 text-[#526155]/80">
            نظر شما پس از ثبت و تایید در همین بخش نمایش داده می‌شود.
          </p>
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#1F3825] px-5 text-[11.5px] font-extrabold text-[#F8F6F1] transition hover:bg-[#142618] active:scale-[0.97] disabled:opacity-60 sm:text-xs"
          >
            {submitting ? (
              <Loader2 size={13} className="animate-spin" />
            ) : (
              <Send size={13} />
            )}
            ثبت نظر
          </button>
        </div>
      </form>
    </div>
  );
}
