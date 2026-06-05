import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils/cn";
import type { HTMLAttributes } from "react";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-lg px-2.5 py-0.5 text-xs font-medium border transition-colors",
  {
    variants: {
      variant: {
        default:
          "bg-white/[0.06] text-text-secondary border-white/[0.1]",
        primary:
          "bg-accent-primary/15 text-accent-primary border-accent-primary/30",
        secondary:
          "bg-accent-secondary/15 text-accent-secondary border-accent-secondary/30",
        research:
          "bg-violet-500/15 text-violet-400 border-violet-500/30",
        news:
          "bg-cyan-500/15 text-cyan-400 border-cyan-500/30",
        blog:
          "bg-amber-500/15 text-amber-400 border-amber-500/30",
        social:
          "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
        llm:
          "bg-purple-500/15 text-purple-400 border-purple-500/30",
        cv:
          "bg-orange-500/15 text-orange-400 border-orange-500/30",
        nlp:
          "bg-green-500/15 text-green-400 border-green-500/30",
        robotics:
          "bg-red-500/15 text-red-400 border-red-500/30",
        agents:
          "bg-cyan-500/15 text-cyan-400 border-cyan-500/30",
        multimodal:
          "bg-pink-500/15 text-pink-400 border-pink-500/30",
        genai:
          "bg-teal-500/15 text-teal-400 border-teal-500/30",
        infra:
          "bg-indigo-500/15 text-indigo-400 border-indigo-500/30",
        ethics:
          "bg-yellow-500/15 text-yellow-400 border-yellow-500/30",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

interface BadgeProps
  extends HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
