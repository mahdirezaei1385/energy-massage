"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FaqItemData } from "@/data/faqs";

export function FaqAccordion({
  items,
  defaultOpen = 0,
}: {
  items: FaqItemData[];
  defaultOpen?: number | null;
}) {
  const [openIdx, setOpenIdx] = useState<number | null>(defaultOpen);

  return (
    <div className="space-y-2.5 sm:space-y-3">
      {items.map((f, i) => {
        const open = openIdx === i;
        return (
          <div
            key={f.q}
            className={`overflow-hidden rounded-2xl border bg-white transition-all duration-300 ${
              open
                ? "border-[#C2A477]/70 shadow-[0_16px_40px_-20px_rgba(20,38,24,0.22)]"
                : "border-[#E2DDD2]"
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIdx(open ? null : i)}
              aria-expanded={open}
              className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-right sm:gap-4 sm:px-6 sm:py-5"
            >
              <span className="text-[13px] font-extrabold leading-6 text-[#162419] sm:text-[15px] sm:leading-7">
                {f.q}
              </span>
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-all duration-500 sm:h-8 sm:w-8 ${
                  open
                    ? "rotate-180 bg-[#1F3825] text-[#C2A477]"
                    : "bg-[#EFECE4] text-[#526155]"
                }`}
              >
                <ChevronDown size={15} />
              </span>
            </button>
            <div className={`acc-body ${open ? "acc-open" : ""}`}>
              <div className="acc-inner">
                <p className="border-t border-[#EFECE4] px-4 pb-4 pt-3 text-[12px] leading-[2] text-[#526155] sm:px-6 sm:pb-6 sm:pt-4 sm:text-[13.5px] sm:leading-8">
                  {f.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
