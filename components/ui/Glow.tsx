import { cn } from "@/lib/utils";

interface GlowProps {
  className?: string;
  color?: "green" | "orange" | "amber" | "emerald";
  size?: "sm" | "md" | "lg";
}

const COLORS = {
  green:   "bg-[#D4845A]",
  orange:  "bg-orange-400",
  amber:   "bg-[#D4845A]",
  emerald: "bg-[#D4845A]",
};

const SIZES = {
  sm: "w-32 h-32 opacity-20",
  md: "w-64 h-64 opacity-15",
  lg: "w-96 h-96 opacity-10",
};

export default function Glow({ className, color = "green", size = "md" }: GlowProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "absolute rounded-full blur-3xl pointer-events-none",
        COLORS[color],
        SIZES[size],
        className
      )}
    />
  );
}
