"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils/cn";

interface LiveIndicatorProps {
  active?: boolean;
  className?: string;
}

export function LiveIndicator({ active = true, className }: LiveIndicatorProps) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div className="relative flex items-center justify-center size-2.5">
        <motion.span
          className={cn(
            "absolute inset-0 rounded-full",
            active ? "bg-cyan-400" : "bg-text-muted"
          )}
          animate={
            active
              ? {
                  scale: [1, 1.5, 1],
                  opacity: [1, 0.5, 1],
                }
              : {}
          }
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        {active && (
          <motion.span
            className="absolute inset-0 rounded-full bg-cyan-400/30"
            animate={{
              scale: [1, 2.5],
              opacity: [0.6, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeOut",
            }}
          />
        )}
      </div>
      <span
        className={cn(
          "text-xs font-medium tracking-wider uppercase",
          active ? "text-cyan-400" : "text-text-muted"
        )}
      >
        {active ? "Live" : "Offline"}
      </span>
    </div>
  );
}
