import { NextResponse } from "next/server";
import {
  SECTIONS,
  TIME_SLOTS,
  WHATSAPP_NUMBER,
  type SectionId,
} from "@/data/site";
import { EXTRA_SERVICES, MAIN_SERVICES } from "@/data/services";
import { OILS } from "@/data/oils";
import {
  faNum,
  getBookingDays,
  isValidIranMobile,
  normalizePhone,
  toman,
} from "@/lib/format";
import {
  appendBooking,
  getStoredBookings,
  notifyReception,
  type StoredBooking,
} from "@/lib/storage";

/**
 * GET /api/bookings
 * فقط اسلات‌های واقعاً رزروشده را (بدون هیچ اطلاعات شخصی مشتری) برمی‌گرداند
 * تا از تداخل رزرو واقعی جلوگیری شود — بدون مسدودسازی مصنوعی و ساختگی!
 */
export async function GET() {
  const bookings = await getStoredBookings();
  const bookedSlots = bookings.map((b) => ({
    section: b.section,
    isoDate: b.isoDate,
    slot: b.slot,
  }));
  return NextResponse.json({ bookedSlots });
}

interface BookingPayload {
  section?: string;
  serviceId?: string;
  extras?: string[];
  oilId?: string | null;
  isoDate?: string;
  slot?: string;
  name?: string;
  phone?: string;
  note?: string;
}

export async function POST(request: Request) {
  let body: BookingPayload;
  try {
    body = (await request.json()) as BookingPayload;
  } catch {
    return NextResponse.json(
      { error: "فرمت اطلاعات ارسالی نامعتبر است." },
      { status: 400 }
    );
  }

  const secObj = SECTIONS.find((s) => s.id === body.section);
  if (!secObj) {
    return NextResponse.json(
      { error: "لطفاً بخش سالن (بانوان یا آقایان) را انتخاب کنید." },
      { status: 400 }
    );
  }

  const svcObj = MAIN_SERVICES.find((s) => s.id === body.serviceId);
  if (!svcObj) {
    return NextResponse.json(
      { error: "لطفاً یکی از خدمات اصلی را انتخاب کنید." },
      { status: 400 }
    );
  }

  const validDays = getBookingDays(7);
  const dayObj = validDays.find((d) => d.isoDate === body.isoDate);
  if (!dayObj) {
    return NextResponse.json(
      { error: "تاریخ انتخابی معتبر نیست؛ لطفاً یکی از روزهای مجاز را انتخاب کنید." },
      { status: 400 }
    );
  }

  const slotStr = body.slot || "";
  if (!(TIME_SLOTS as readonly string[]).includes(slotStr)) {
    return NextResponse.json(
      { error: "ساعت انتخابی در بازه کاری سالن (۱۲:۰۰ تا ۲۲:۰۰) نیست." },
      { status: 400 }
    );
  }

  const name = (body.name || "").trim();
  const phone = normalizePhone(body.phone || "");
  const note = (body.note || "").trim().slice(0, 300);

  if (name.length < 3 || name.length > 80) {
    return NextResponse.json(
      { error: "لطفاً نام و نام خانوادگی خود را کامل وارد کنید." },
      { status: 400 }
    );
  }

  if (!isValidIranMobile(phone)) {
    return NextResponse.json(
      { error: "شماره موبایل معتبر وارد کنید؛ مانند ۰۹۱۲۳۴۵۶۷۸۹" },
      { status: 400 }
    );
  }

  // بررسی تداخل واقعی رزرو در همان بخش، روز و ساعت
  const existing = await getStoredBookings();
  const alreadyTaken = existing.some(
    (b) =>
      b.section === secObj.id &&
      b.isoDate === dayObj.isoDate &&
      b.slot === slotStr
  );
  if (alreadyTaken) {
    return NextResponse.json(
      {
        error:
          "این بازه زمانی دقایقی پیش رزرو شده است؛ لطفاً ساعت دیگری انتخاب کنید.",
      },
      { status: 409 }
    );
  }

  const extraIds = Array.isArray(body.extras) ? body.extras : [];
  const chosenExtras = EXTRA_SERVICES.filter((x) => extraIds.includes(x.id)).map(
    (x) => ({ id: x.id, name: x.name, price: x.price })
  );
  const chosenOil = body.oilId
    ? OILS.find((o) => o.id === body.oilId) || null
    : null;

  const extrasTotal = chosenExtras.reduce((sum, x) => sum + x.price, 0);
  const total = svcObj.price + extrasTotal + (chosenOil ? chosenOil.price : 0);

  const code = `ENR-${Math.floor(10000 + Math.random() * 90000)}`;

  const escapeHtml = (s: string) =>
    s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  const plainMsg = [
    `🌿 رزرو آنلاین جدید در انرژی ماساژ`,
    `━━━━━━━━━━━━━━━━`,
    `🎫 کد رزرو: ${code}`,
    `👤 نام: ${name}`,
    `📱 موبایل: ${phone}`,
    `🏛 بخش: ${secObj.title} (${secObj.sub})`,
    `✨ خدمت: ${svcObj.name} — ${svcObj.duration}`,
    chosenExtras.length
      ? `➕ مکمل: ${chosenExtras.map((x) => x.name).join("، ")}`
      : null,
    chosenOil ? `💧 روغن اختصاصی: روغن ${chosenOil.name}` : null,
    `📅 روز: ${dayObj.fullLabel}`,
    `⏰ ساعت: ${slotStr}`,
    `💰 مبلغ کل (تسویه در سالن): ${toman(total)}`,
    note ? `📝 یادداشت: ${note}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  const telegramMsg = [
    `🌿 <b>رزرو جدید در انرژی ماساژ</b>`,
    `🎫 کد رزرو: <code>${code}</code>`,
    `👤 مراجعه‌کننده: <b>${escapeHtml(name)}</b>`,
    `📱 موبایل: <code>${phone}</code>`,
    `🏛 بخش سالن: ${secObj.title} (${secObj.sub})`,
    `✨ خدمت: ${svcObj.name} — ${svcObj.duration}`,
    chosenExtras.length
      ? `➕ مکمل: ${chosenExtras.map((x) => x.name).join("، ")}`
      : null,
    chosenOil ? `💧 روغن اختصاصی: روغن ${chosenOil.name}` : null,
    `📅 روز: ${dayObj.fullLabel}`,
    `⏰ ساعت: ${slotStr}`,
    `💰 مبلغ کل (تسویه در سالن): <b>${toman(total)}</b>`,
    note ? `📝 یادداشت: ${escapeHtml(note)}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  const notifications = await notifyReception({
    title: `رزرو جدید (${code}) — ${name}`,
    plainText: plainMsg,
    htmlText: telegramMsg,
  });

  const record: StoredBooking = {
    code,
    createdAt: new Date().toISOString(),
    section: secObj.id as SectionId,
    sectionTitle: `${secObj.title} (${secObj.sub})`,
    serviceId: svcObj.id,
    serviceName: svcObj.name,
    serviceDuration: svcObj.duration,
    servicePrice: svcObj.price,
    extras: chosenExtras,
    oil: chosenOil
      ? { id: chosenOil.id, name: chosenOil.name, price: chosenOil.price }
      : null,
    isoDate: dayObj.isoDate,
    dayLabel: dayObj.fullLabel,
    slot: slotStr,
    name,
    phone,
    note,
    total,
    notifications,
  };

  await appendBooking(record);

  // لینک آماده ارسال تایید به واتساپ مدیریت سالن
  const waText = [
    `سلام، رزرو آنلاین من در سایت انرژی ماساژ ثبت شد:`,
    `کد رزرو: ${code}`,
    `نام: ${name}`,
    `بخش: ${secObj.title}`,
    `خدمت: ${svcObj.name} (${svcObj.duration})`,
    chosenExtras.length
      ? `خدمات تکمیلی: ${chosenExtras.map((x) => x.name).join(" + ")}`
      : null,
    chosenOil ? `روغن اختصاصی: روغن ${chosenOil.name}` : null,
    `زمان: ${dayObj.fullLabel} — ساعت ${slotStr}`,
    `مبلغ کل: ${faNum(total)} تومان`,
    note ? `یادداشت: ${note}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    waText
  )}`;

  return NextResponse.json(
    {
      ok: true,
      booking: {
        code: record.code,
        name: record.name,
        phone: record.phone,
        note: record.note,
        section: secObj,
        service: {
          id: svcObj.id,
          name: svcObj.name,
          duration: svcObj.duration,
          price: svcObj.price,
        },
        extras: record.extras,
        oil: record.oil,
        day: dayObj,
        slot: record.slot,
        total: record.total,
        notifications,
        whatsappUrl,
      },
    },
    { status: 201 }
  );
}
