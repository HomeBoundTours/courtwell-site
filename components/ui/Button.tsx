"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "outline";
type Size = "sm" | "md" | "lg";

const VARIANTS: Record<Variant, string> = {
  primary:
    "bg-[#B8622C] text-white shadow-[0_8px_24px_rgba(184,98,44,0.25)] hover:bg-[#8A461F] hover:shadow-[0_12px_32px_rgba(184,98,44,0.35)] active:shadow-[0_4px_12px_rgba(184,98,44,0.20)]",
  secondary:
    "bg-slate-100 text-slate-900 hover:bg-slate-200",
  ghost:
    "bg-white/10 text-white border border-white/20 backdrop-blur-sm hover:bg-white/20",
  outline:
    "border-2 border-[#B8622C] text-[#8A461F] hover:bg-[#FBF1EA] bg-transparent",
};

const SIZES: Record<Size, string> = {
  sm: "text-sm px-5 py-2.5 gap-1.5",
  md: "text-[15px] px-7 py-3.5 gap-2",
  lg: "text-[15px] px-8 py-4 gap-2 font-bold",
};

const BASE =
  "inline-flex items-center justify-center rounded-full font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8622C] focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none whitespace-nowrap no-underline";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

interface LinkButtonProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: Variant;
  size?: Size;
  external?: boolean;
}

export function Button({ variant = "primary", size = "md", className, children, ...props }: ButtonProps) {
  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      className={cn(BASE, VARIANTS[variant], SIZES[size], className)}
      {...(props as object)}
    >
      {children}
    </motion.button>
  );
}

export function LinkButton({ variant = "primary", size = "md", className, children, external, ...props }: LinkButtonProps) {
  return (
    <motion.a
      whileTap={{ scale: 0.97 }}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={cn(BASE, VARIANTS[variant], SIZES[size], className)}
      {...(props as object)}
    >
      {children}
    </motion.a>
  );
}
