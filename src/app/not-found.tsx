import Link from "next/link";
import { ArrowLeft, CalendarDays, Home } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="flex min-h-[70vh] items-center justify-center px-4 pt-24 pb-16">
        <div className="max-w-md rounded-3xl border border-[#E2DDD2] bg-white p-8 text-center shadow-sm">
          <div className="text-[52px] font-black text-[#C2A477]">۴۰۴</div>
          <h1 className="mt-2 text-[20px] font-black text-[#162419]">
            صفحه مورد نظر پیدا نشد
          </h1>
          <p className="mt-2 text-[13px] leading-7 text-[#526155]">
            ممکن است نشانی صفحه تغییر کرده باشد. می‌توانید از طریق دکمه‌های زیر
            به صفحه اصلی یا رزرو آنلاین نوبت بازگردید.
          </p>
          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1F3825] px-5 py-2.5 text-[12.5px] font-extrabold text-[#F8F6F1]"
            >
              <Home size={14} />
              صفحه اصلی
            </Link>
            <Link
              href="/#booking"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-l from-[#C2A477] to-[#D9BE93] px-5 py-2.5 text-[12.5px] font-black text-[#142618]"
            >
              <CalendarDays size={14} />
              رزرو نوبت
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-1 rounded-full border border-[#E2DDD2] px-4 py-2.5 text-[12px] font-bold text-[#526155]"
            >
              خدمات
              <ArrowLeft size={13} />
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
