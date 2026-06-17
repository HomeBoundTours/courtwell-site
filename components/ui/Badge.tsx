import { cn } from "@/lib/utils";

type BadgeColor = "green" | "emerald" | "amber" | "red" | "slate" | "orange";

const COLORS: Record<BadgeColor, string> = {
  green:   "bg-[#FBF1EA] text-[#6E3717] border-[#F6E3D6]",
  emerald: "bg-[#FBF1EA] text-[#8A461F] border-[#F6E3D6]",
  amber:   "bg-[#FBF1EA] text-[#8A461F] border-[#F6E3D6]",
  red:     "bg-red-50 text-red-600 border-red-100",
  slate:   "bg-slate-100 text-slate-600 border-slate-200",
  orange:  "bg-orange-50 text-orange-600 border-orange-100",
};

interface BadgeProps {
  color?: BadgeColor;
  className?: string;
  children: React.ReactNode;
}

export default function Badge({ color = "green", className, children }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border",
        COLORS[color],
        className
      )}
    >
      {children}
    </span>
  );
}
