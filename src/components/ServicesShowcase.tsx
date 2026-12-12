"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, Clock, Droplets, Info, Phone, Plus } from "lucide-react";
import { CATEGORIES, SERVICES, type CategoryId } from "@/data/services";
import { PHONES } from "@/data/site";
import { faNum } from "@/lib/format";
import { ServiceIcon } from "./Icons";

export function dispatchSelectService(detail: {
  serviceId?: string;
  extraId?: string;
  oilId?: string;
}) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("energy-select-service", { detail }));
  const el = document.getElementById("booking");
  if (el) {
    const offset = window.innerWidth < 640 ? 74 : 92;
    window.scrollTo({
      top: el.getBoundingClientRect().top + window.scrollY - offset,
      behavior: "smooth",
    });
  }
}

export function ServicesShowcase() {
  const [activeCat, setActiveCat] = useState<CategoryId>("h60");

  return (
    <div>
      <div className="relative mt-5 sm:mt-8">
        <div
          role="tablist"
          aria-label="دسته‌بندی خدمات انرژی ماساژ"
          className="tabs-scroll -mx-4 flex snap-x gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0 xl:justify-center"
        >
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              role="tab"
              id={`tab-${c.id}`}
              aria-controls={`panel-${c.id}`}
              aria-selected={activeCat === c.id}
              onClick={(e) => {
                setActiveCat(c.id);
                e.currentTarget.scrollIntoView({
                  behavior: "smooth",
                  inline: "center",
                  block: "nearest",
                });
              }}
              className={`snap-center whitespace-nowrap rounded-full border px-3.5 py-2 text-[11.5px] font-bold transition-all duration-300 active:scale-[0.97] sm:px-5 sm:py-2.5 sm:text-[13px] ${
                activeCat === c.id
                  ? "border-transparent bg-[#1F3825] text-[#F8F6F1] shadow-[0_12px_30px_-12px_rgba(31,56,37,0.6)]"
                  : "border-[#E2DDD2] bg-white text-[#526155] hover:border-[#60755C]/70 hover:text-[#162419]"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-2.5 flex items-center justify-center gap-1.5 text-center text-[10.5px] leading-5 text-[#526155] sm:gap-2 sm:text-xs">
        <Droplets size={13} className="shrink-0 text-[#C2A477]" />
        همه جلسات با روغن‌های اختصاصی انرژی ماساژ و پک بهداشتی یک‌بارمصرف ارائه
        می‌شوند.
      </p>

      {/* همه ۲۲ خدمت در HTML اولیه رندر می‌شوند تا گوگل و هوش مصنوعی تمام خدمات و تعرفه‌ها را کامل ایندکس کنند */}
      {CATEGORIES.map((cat) => {
        const list = SERVICES.filter((s) => s.cat === cat.id);
        const isActive = activeCat === cat.id;

        return (
          <div
            key={cat.id}
            role="tabpanel"
            id={`panel-${cat.id}`}
            aria-labelledby={`tab-${cat.id}`}
            className={`mt-4 grid-cols-2 gap-2.5 sm:mt-6 sm:gap-5 ${
              isActive ? "grid" : "hidden"
            }`}
          >
            {list.map((s, i) => (
              <article
                key={s.id}
                className="card-in group flex h-full flex-col rounded-2xl border border-[#E2DDD2] bg-white p-3 transition-all duration-300 hover:-translate-y-1 hover:border-[#C2A477]/70 hover:shadow-[0_24px_50px_-22px_rgba(20,38,24,0.3)] sm:p-6"
                style={{ animationDelay: `${i * 55}ms` }}
              >
                <div className="flex items-start justify-between gap-1.5 sm:gap-2">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#EFECE4] text-[#1F3825] transition-colors duration-300 group-hover:bg-[#1F3825] group-hover:text-[#C2A477] sm:h-12 sm:w-12 sm:rounded-2xl">
                    <ServiceIcon
                      name={s.icon}
                      className="h-[16px] w-[16px] sm:h-[22px] sm:w-[22px]"
                    />
                  </span>
                  <div className="flex min-w-0 flex-col items-end gap-1 sm:flex-row sm:flex-wrap sm:items-center sm:justify-end sm:gap-1.5">
                    {s.tag && (
                      <span className="whitespace-nowrap rounded-full bg-[#C2A477]/15 px-2 py-0.5 text-[8.5px] font-extrabold text-[#A9885C] sm:px-3 sm:py-1 sm:text-[10.5px]">
                        {s.tag}
                      </span>
                    )}
                    {s.cat !== "facial" && (
                      <span className="flex items-center gap-0.5 whitespace-nowrap rounded-full bg-[#EFECE4] px-2 py-0.5 text-[9px] font-bold text-[#526155] sm:gap-1 sm:px-3 sm:py-1 sm:text-[11px]">
                        {s.cat === "extra" ? (
                          <Plus size={10} />
                        ) : (
                          <Clock size={10} />
                        )}
                        {s.duration}
                      </span>
                    )}
                  </div>
                </div>

                <h3 className="mt-2.5 text-[12.5px] font-extrabold leading-5 text-[#162419] sm:mt-4 sm:text-lg sm:leading-7">
                  <Link
                    href={`/services/${s.slug}`}
                    className="transition hover:text-[#60755C]"
                  >
                    {s.name}
                  </Link>
                </h3>
                <p className="mt-1 line-clamp-3 flex-1 text-[10px] leading-[1.75] text-[#526155] sm:mt-2 sm:line-clamp-none sm:text-[13px] sm:leading-7">
                  {s.desc}
                </p>

                <div className="mt-3 flex flex-col gap-2 border-t border-[#EFECE4] pt-2.5 sm:mt-5 sm:flex-row sm:items-end sm:justify-between sm:gap-3 sm:pt-4">
                  <div>
                    <div className="text-[8.5px] text-[#526155] sm:text-[10.5px]">
                      هزینه جلسه
                    </div>
                    <div className="mt-0.5 whitespace-nowrap text-[13.5px] font-black text-[#1F3825] sm:text-xl">
                      {faNum(s.price)}{" "}
                      <span className="text-[9px] font-bold text-[#526155] sm:text-[11px]">
                        تومان
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        dispatchSelectService(
                          s.cat === "extra"
                            ? { extraId: s.id }
                            : { serviceId: s.id }
                        )
                      }
                      className="inline-flex min-h-[34px] w-full items-center justify-center gap-1 whitespace-nowrap rounded-full bg-[#1F3825] px-2.5 py-1.5 text-[10.5px] font-extrabold text-[#F8F6F1] transition-all hover:bg-[#142618] active:scale-[0.96] sm:order-2 sm:min-h-[40px] sm:w-auto sm:gap-1.5 sm:px-4 sm:py-2 sm:text-xs"
                    >
                      رزرو خدمت
                      <ArrowLeft size={11} />
                    </button>
                    <Link
                      href={`/services/${s.slug}`}
                      className="inline-flex min-h-[30px] w-full items-center justify-center gap-1 whitespace-nowrap rounded-full border border-[#E2DDD2] px-2.5 py-1 text-[10px] font-bold text-[#526155] transition hover:border-[#60755C] hover:text-[#162419] sm:order-1 sm:min-h-[40px] sm:w-auto sm:px-3.5 sm:py-2 sm:text-xs"
                    >
                      <Info size={11} />
                      جزئیات
                    </Link>
                  </div>
                </div>
              </article>
            ))}

            {list.length % 2 === 1 && (
              <div className="card-in flex h-full flex-col items-start justify-center rounded-2xl border-2 border-dashed border-[#D8D2C2] bg-[#EFECE4]/50 p-3.5 sm:p-6">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white text-[#60755C] shadow-sm sm:h-12 sm:w-12 sm:rounded-2xl">
                  <Phone size={16} />
                </span>
                <h3 className="mt-2.5 text-[12px] font-extrabold leading-5 text-[#162419] sm:mt-4 sm:text-lg sm:leading-6">
                  در انتخاب خدمت مطمئن نیستید؟
                </h3>
                <p className="mt-1 text-[10px] leading-[1.75] text-[#526155] sm:mt-2 sm:text-[13px] sm:leading-7">
                  پیش از رزرو تماس بگیرید؛ مشاوره انتخاب ماساژ یا فیشیال متناسب
                  با نیاز شما رایگان است.
                </p>
                <a
                  href={`tel:${PHONES[0].tel}`}
                  className="mt-3 inline-flex min-h-[34px] w-full items-center justify-center gap-1 whitespace-nowrap rounded-full border border-[#60755C]/40 bg-white px-2.5 py-1.5 text-[10px] font-extrabold text-[#1F3825] transition hover:border-[#1F3825] hover:bg-[#1F3825] hover:text-[#F8F6F1] sm:mt-4 sm:min-h-[40px] sm:w-auto sm:px-5 sm:py-2.5 sm:text-xs"
                >
                  <Phone size={12} />
                  مشاوره رایگان
                </a>
              </div>
            )}
          </div>
        );
      })}

      <div className="mt-6 text-center sm:mt-8">
        <Link
          href="/services"
          className="inline-flex items-center gap-2 rounded-full border border-[#D8D2C2] bg-white px-5 py-2.5 text-[11.5px] font-extrabold text-[#1F3825] shadow-sm transition hover:border-[#1F3825] hover:bg-[#1F3825] hover:text-[#F8F6F1] sm:px-6 sm:py-3 sm:text-[13px]"
        >
          مشاهده لیست و جدول تعرفه تمام ۲۲ خدمت در یک صفحه
          <ArrowLeft size={14} />
        </Link>
      </div>
    </div>
  );
}
