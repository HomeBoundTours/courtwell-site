import { cn } from "@/lib/utils";

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: "sm" | "md" | "lg";
}

export default function Container({ size = "lg", className, children, ...props }: ContainerProps) {
  const maxW = { sm: "max-w-2xl", md: "max-w-4xl", lg: "max-w-[1160px]" }[size];
  return (
    <div className={cn("w-full mx-auto px-6", maxW, className)} {...props}>
      {children}
    </div>
  );
}
