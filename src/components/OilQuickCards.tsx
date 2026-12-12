"use client";

import { Droplets, Plus } from "lucide-react";
import { OILS } from "@/data/oils";
import { faNum } from "@/lib/format";
import { dispatchSelectService } from "./ServicesShowcase";

export function OilQuickCards() {
  return (
    <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-3">
      {OILS.map((o) => (
        <button
          key={o.id}
          type="button"
          onClick={() => dispatchSelectService({ oilId: o.id })}
          className="group flex items-center justify-between gap-3 rounded-2xl border border-[#D8D2C2] bg-white/95 px-3.5 py-3 text-right transition hover:-translate-y-0.5 hover:border-[#C2A477] hover:shadow-md active:scale-[0.98] sm:flex-col sm:justify-center sm:p-4 sm:text-center"
        >
          <div className="flex items-center gap-2.5 sm:flex-col sm:gap-1.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#C2A477]/15 text-[#A9885C] transition group-hover:bg-[#1F3825] group-hover:text-[#C2A477] sm:mx-auto sm:h-10 sm:w-10">
              <Droplets size={16} />
            </span>
            <div>
              <div className="text-[12.5px] font-extrabold leading-5 text-[#162419] sm:text-[12px]">
                {o.card}
              </div>
              <span className="mt-0.5 inline-flex items-center gap-0.5 text-[10px] font-bold text-[#60755C] group-hover:text-[#1F3825] sm:hidden">
                <Plus size={10} />
                افزودن به رزرو
              </span>
            </div>
          </div>

          <div className="text-left sm:text-center">
            <div className="whitespace-nowrap text-[13px] font-black leading-5 text-[#A9885C] sm:text-[12.5px]">
              {faNum(o.price)}{" "}
              <span className="text-[10px] font-bold sm:text-[9.5px]">
                تومان
              </span>
            </div>
            <span className="mt-1.5 hidden items-center justify-center gap-0.5 text-[10px] font-bold text-[#60755C] group-hover:text-[#1F3825] sm:inline-flex">
              <Plus size={10} />
              افزودن به رزرو
            </span>
          </div>
        </button>
      ))}
    </div>
  );
}
