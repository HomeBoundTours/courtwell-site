"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
  pad?: "sm" | "md" | "lg";
  variant?: "dark" | "light";
}

export default function Card({
  hover = true,
  pad = "md",
  variant = "dark",
  className,
  children,
  ...props
}: CardProps) {
  const padding = { sm: "p-5", md: "p-6", lg: "p-8" }[pad];

  const base = cn(
    "rounded-2xl border",
    variant === "light"
      ? "bg-white border-black/[0.07] shadow-[0_2px_12px_rgba(0,0,0,0.06),0_1px_3px_rgba(0,0,0,0.04)]"
      : "bg-white/[0.04] border-white/[0.09] backdrop-blur-sm",
    padding,
    className
  );

  if (hover) {
    return (
      <motion.div
        whileHover={
          variant === "light"
            ? { y: -3, boxShadow: "0 12px 40px rgba(0,0,0,0.12),0 2px 8px rgba(0,0,0,0.06)" }
            : { y: -2, boxShadow: "0 12px 40px rgba(0,0,0,0.40),0 1px 4px rgba(0,0,0,0.25)" }
        }
        transition={{ duration: 0.2, ease: "easeOut" }}
        className={base}
        {...(props as object)}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <div className={base} {...props}>
      {children}
    </div>
  );
}
