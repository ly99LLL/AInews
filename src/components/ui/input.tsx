import { forwardRef, type InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

const Input = forwardRef<
  HTMLInputElement,
  InputHTMLAttributes<HTMLInputElement>
>(({ className, type, ...props }, ref) => (
  <input
    type={type}
    className={cn(
      "flex h-11 w-full rounded-xl border border-white/[0.1] bg-white/[0.04] px-4 py-2 text-sm text-text-primary placeholder:text-text-muted",
      "backdrop-blur-xl transition-all duration-300",
      "file:border-0 file:bg-transparent file:text-sm file:font-medium",
      "focus-visible:outline-none focus-visible:border-accent-primary/50 focus-visible:bg-white/[0.06] focus-visible:shadow-[0_0_20px_rgba(168,85,247,0.1)]",
      "disabled:cursor-not-allowed disabled:opacity-50",
      className
    )}
    ref={ref}
    {...props}
  />
));
Input.displayName = "Input";

export { Input };
