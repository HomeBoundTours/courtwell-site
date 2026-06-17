import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  id?: string;
  align?: "left" | "center";
  className?: string;
  dark?: boolean;
}

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  id,
  align = "left",
  className,
  dark = false,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "mb-12",
        align === "center" && "text-center mx-auto max-w-2xl",
        className
      )}
    >
      {eyebrow && (
        <div
          className={cn(
            "inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.14em] uppercase mb-5",
            dark
              ? "text-[#D4845A]"
              : "text-[#8A461F]"
          )}
        >
          <span
            className={cn(
              "inline-block w-5 h-px rounded-full",
              dark ? "bg-[#D4845A] opacity-65" : "bg-[#8A461F] opacity-65"
            )}
          />
          {eyebrow}
        </div>
      )}
      <h2
        id={id}
        className={cn(
          "font-serif text-[clamp(1.9rem,4vw,2.8rem)] font-500 tracking-[-0.01em] leading-[1.10] mb-4",
          dark ? "text-[#F7F4EE]" : "text-[#253D35]"
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "text-[1.05rem] leading-relaxed",
            dark ? "text-[rgba(178,190,176,0.85)]" : "text-[#7A7062]"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
