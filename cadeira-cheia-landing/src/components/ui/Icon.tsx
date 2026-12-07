import type { JSX } from "react";
import type { IconType } from "react-icons";
import {
  TbArmchair,
  TbBell,
  TbBox,
  TbBrandWhatsapp,
  TbBuildingStore,
  TbCalendarEvent,
  TbCash,
  TbCashBanknote,
  TbChartBar,
  TbCheck,
  TbClock,
  TbCrown,
  TbDeviceMobile,
  TbFileImport,
  TbFileSpreadsheet,
  TbGift,
  TbHeadset,
  TbLink,
  TbListCheck,
  TbNotebook,
  TbPercentage,
  TbQrcode,
  TbReceipt,
  TbScissors,
  TbShieldCheck,
  TbSparkles,
  TbSpeakerphone,
  TbStar,
  TbUser,
  TbUsers,
} from "react-icons/tb";
import type { IconKey } from "@/features/landing/content";
import { cn } from "@/lib/cn";

const icons: Record<IconKey, IconType> = {
  calendar: TbCalendarEvent,
  link: TbLink,
  user: TbUser,
  users: TbUsers,
  whatsapp: TbBrandWhatsapp,
  bell: TbBell,
  cash: TbCash,
  percent: TbPercentage,
  box: TbBox,
  chart: TbChartBar,
  excel: TbFileSpreadsheet,
  clock: TbClock,
  pix: TbQrcode,
  crown: TbCrown,
  gift: TbGift,
  cashback: TbCashBanknote,
  megaphone: TbSpeakerphone,
  sparkles: TbSparkles,
  receipt: TbReceipt,
  store: TbBuildingStore,
  headset: TbHeadset,
  scissors: TbScissors,
  chair: TbArmchair,
  phone: TbDeviceMobile,
  notebook: TbNotebook,
  check: TbCheck,
  shield: TbShieldCheck,
  import: TbFileImport,
  list: TbListCheck,
  star: TbStar,
};

export function Icon({ name, className }: { name: IconKey; className?: string }): JSX.Element {
  const Cmp = icons[name] ?? TbCheck;
  return <Cmp aria-hidden="true" focusable="false" className={cn("h-5 w-5 shrink-0", className)} />;
}

const tileTones = {
  couro: "bg-couro-50 text-couro ring-couro/10",
  poste: "bg-poste-50 text-poste ring-poste/10",
  ok: "bg-ok-50 text-ok ring-ok/10",
} as const;

export function IconTile({
  name,
  tone = "couro",
  className,
}: {
  name: IconKey;
  tone?: "couro" | "poste" | "ok";
  className?: string;
}): JSX.Element {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-tile ring-1 ring-inset",
        tileTones[tone],
        className,
      )}
    >
      <Icon name={name} className="h-[22px] w-[22px]" />
    </span>
  );
}
