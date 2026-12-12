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
  MessageCircle,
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
  const map = {
    instagram: Instagram,
    whatsapp: MessageCircle,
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
