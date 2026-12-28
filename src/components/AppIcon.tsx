import { BookOpen, Car, Compass, HardHat, IdCard, Minimize2, Moon, Palette, Scale, ScanLine, Scissors, Video } from "lucide-react";
import type { AppProduct } from "@/data/apps";

interface AppIconProps {
  app: Pick<AppProduct, "name" | "iconKey" | "iconImage" | "accentFrom" | "accentTo">;
  size?: "sm" | "md" | "lg";
}

const sizeClasses = {
  sm: "w-12 h-12 rounded-2xl",
  md: "w-16 h-16 rounded-[18px]",
  lg: "w-24 h-24 rounded-[26px]",
};

const iconSizes = {
  sm: "w-6 h-6",
  md: "w-8 h-8",
  lg: "w-11 h-11",
};

export function AppIcon({ app, size = "md" }: AppIconProps) {
  if (app.iconImage) {
    return (
      <img
        src={app.iconImage}
        alt={`${app.name} icon`}
        className={`${sizeClasses[size]} object-cover shadow-sm ring-1 ring-black/10 shrink-0 bg-slate-100`}
      />
    );
  }

  const Icon =
    app.iconKey === "car"
      ? Car
      : app.iconKey === "book"
      ? BookOpen
      : app.iconKey === "scale"
      ? Scale
      : app.iconKey === "palette"
      ? Palette
      : app.iconKey === "hardhat"
      ? HardHat
      : app.iconKey === "moon"
      ? Moon
      : app.iconKey === "video"
      ? Video
      : app.iconKey === "scissors"
      ? Scissors
      : app.iconKey === "minimize"
      ? Minimize2
      : app.iconKey === "scan"
      ? ScanLine
      : app.iconKey === "idcard"
      ? IdCard
      : Compass;

  return (
    <div
      className={`${sizeClasses[size]} flex items-center justify-center text-white shadow-sm ring-1 ring-black/5 shrink-0`}
      style={{
        background: `linear-gradient(135deg, ${app.accentFrom}, ${app.accentTo})`,
      }}
      aria-hidden="true"
    >
      <Icon className={iconSizes[size]} strokeWidth={1.85} />
    </div>
  );
}
