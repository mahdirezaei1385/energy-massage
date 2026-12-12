import Image from "next/image";
import {
  Activity,
  Award,
  BadgeCheck,
  Ban,
  Clock,
  Crown,
  Droplets,
  Flame,
  Flower2,
  GlassWater,
  Globe,
  Hammer,
  Hand,
  HeartPulse,
  Instagram,
  Layers,
  Leaf,
  Send,
  Smile,
  Sparkles,
  Target,
  Timer,
  Waves,
  Wind,
  Zap,
  type LucideProps,
} from "lucide-react";
import type { ServiceIconName } from "@/data/services";
import { SITE, SITE_IMAGES, type SocialItem } from "@/data/site";

const SERVICE_ICON_MAP: Record<ServiceIconName, React.ComponentType<LucideProps>> = {
  timer: Timer,
  target: Target,
  hand: Hand,
  smile: Smile,
  flower: Flower2,
  waves: Waves,
  "heart-pulse": HeartPulse,
  layers: Layers,
  hammer: Hammer,
  flame: Flame,
  droplets: Droplets,
  crown: Crown,
  sparkles: Sparkles,
  wind: Wind,
  "glass-water": GlassWater,
  zap: Zap,
  activity: Activity,
};

export function ServiceIcon({
  name,
  ...props
}: { name: ServiceIconName } & LucideProps) {
  const Icon = SERVICE_ICON_MAP[name] || Sparkles;
  return <Icon {...props} />;
}

export function TrustIcon({
  name,
  ...props
}: { name: "clock" | "award" | "globe" | "badge" } & LucideProps) {
  const map = {
    clock: Clock,
    award: Award,
    globe: Globe,
    badge: BadgeCheck,
  };
  const Icon = map[name];
  return <Icon {...props} />;
}

export function OilPointIcon({
  name,
  ...props
}: { name: "leaf" | "ban" | "droplets" } & LucideProps) {
  const map = {
    leaf: Leaf,
    ban: Ban,
    droplets: Droplets,
  };
  const Icon = map[name];
  return <Icon {...props} />;
}

export function WhatsAppIcon({ size = 18, className = "" }: LucideProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {/* حباب رسمی واتساپ با دنباله پایین-چپ */}
      <path d="M12 2.75a9.25 9.25 0 0 0-8.04 13.84L2.8 21.2l4.75-1.13A9.25 9.25 0 1 0 12 2.75Z" />
      {/* گوشی تلفن داخل آیکون واتساپ */}
      <path
        d="M9.45 7.9c-.22-.48-.45-.49-.66-.5h-.56c-.2 0-.52.08-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.06 2.88 1.21 3.08.15.2 2.05 3.28 5.06 4.46 2.5.98 3.01.79 3.55.74.54-.05 1.75-.71 2-1.4.24-.69.24-1.28.17-1.4-.07-.12-.27-.2-.57-.35-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.65-2.05-.17-.3-.02-.46.13-.6.13-.14.3-.35.44-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.64-1.6-.9-2.18Z"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}

function BaleIcon({ size = 18, className = "" }: LucideProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {/* آیکون اختصاصی پیام‌رسان بله: حباب گفتگو با گوشه بالا-چپ و تیک */}
      <path d="M4.2 4.6c0-.85.9-1.38 1.62-.94l2.12 1.28A8.6 8.6 0 1 1 4.2 12.2V4.6Z" />
      <path d="M8.9 12.6l2.3 2.3 4.6-4.7" strokeWidth="2.3" />
    </svg>
  );
}

export function SocialIcon({
  id,
  ...props
}: { id: SocialItem["id"] } & LucideProps) {
  if (id === "bale") {
    return <BaleIcon {...props} />;
  }
  if (id === "whatsapp") {
    return <WhatsAppIcon {...props} />;
  }
  const map = {
    instagram: Instagram,
    telegram: Send,
  };
  const Icon = map[id];
  return <Icon {...props} />;
}

const FERN_D = (() => {
  const arr = ["M100 392 C 97 300 103 160 100 18", "M100 18 Q 106 8 114 6"];
  for (let i = 0; i < 13; i++) {
    const y = 46 + i * 26;
    const len = 18 + i * 4.8;
    arr.push(
      `M100 ${y} Q ${100 + len * 0.55} ${y - 12} ${100 + len} ${y - len * 0.42}`
    );
    arr.push(
      `M100 ${y} Q ${100 - len * 0.55} ${y - 12} ${100 - len} ${y - len * 0.42}`
    );
  }
  return arr;
})();

export function Fern({
  className = "",
  strokeWidth = 2.4,
}: {
  className?: string;
  strokeWidth?: number;
}) {
  return (
    <svg
      viewBox="0 0 200 400"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      className={className}
      aria-hidden="true"
    >
      {FERN_D.map((d, i) => (
        <path key={i} d={d} />
      ))}
    </svg>
  );
}

export function BrandLogo({
  size = "h-9 w-9 sm:h-11 sm:w-11",
}: {
  size?: string;
}) {
  if (SITE_IMAGES.logoCustom) {
    return (
      <span
        className={`relative flex ${size} shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#142618] shadow-[0_8px_20px_-8px_rgba(20,38,24,0.8)] ring-1 ring-[#C2A477]/65`}
      >
        <Image
          src={SITE_IMAGES.logoCustom}
          alt={`لوگوی ${SITE.brandFullFa}`}
          fill
          sizes="48px"
          className="object-cover"
        />
      </span>
    );
  }

  return (
    <span
      className={`relative flex ${size} shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#1F3825] to-[#142618] shadow-[0_8px_20px_-8px_rgba(20,38,24,0.8)] ring-1 ring-[#C2A477]/60`}
    >
      <svg
        viewBox="0 0 64 64"
        className="h-[80%] w-[80%]"
        fill="none"
        stroke="#F8F6F1"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle
          cx="32"
          cy="32"
          r="29"
          stroke="#C2A477"
          strokeOpacity=".45"
          strokeWidth="1.4"
        />
        <circle cx="32" cy="15.5" r="4.4" />
        <path d="M32 22 C 23.5 25.5 18.5 33.5 20 44 C 26 42 30.5 37.5 32 31.5" />
        <path d="M32 22 C 40.5 25.5 45.5 33.5 44 44 C 38 42 33.5 37.5 32 31.5" />
        <path d="M15 47 C 22 53.5 42 53.5 49 47" />
        <path
          d="M24 50.5 C 28 52.5 36 52.5 40 50.5"
          strokeOpacity=".55"
          strokeWidth="1.8"
        />
      </svg>
    </span>
  );
}
