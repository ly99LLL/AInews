"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Search, Command, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils/cn";

export function TopBar() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);

  // Keyboard shortcut
  const onKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen(true);
      }
      if (e.key === "Escape") {
        setOpen(false);
      }
    },
    []
  );

  useEffect(() => {
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onKeyDown]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
      setOpen(false);
    }
  };

  return (
    <>
      <header className="sticky top-0 z-30 h-16 border-b border-white/[0.06] bg-black/60 backdrop-blur-xl flex items-center justify-between px-6">
        {/* Search trigger */}
        <button
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 text-sm text-text-muted hover:text-text-secondary transition-colors"
        >
          <Search className="size-4" />
          <span>搜索AI新闻、论文...</span>
          <kbd className="ml-2 hidden sm:inline-flex items-center gap-0.5 rounded-md border border-white/[0.1] bg-white/[0.04] px-1.5 py-0.5 text-[10px] text-text-muted">
            <Command className="size-2.5" />K
          </kbd>
        </button>

        <div className="flex items-center gap-3">
          {/* User menu placeholder */}
          <div className="size-8 rounded-full bg-gradient-to-br from-violet-500/30 to-cyan-400/30 border border-white/[0.1]" />
        </div>
      </header>

      {/* Search overlay */}
      {open && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <div
            className="fixed top-[20%] left-1/2 -translate-x-1/2 w-full max-w-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <form onSubmit={handleSearch}>
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-text-muted" />
                <Input
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="搜索AI新闻、论文、话题..."
                  className="pl-12 pr-12 h-14 text-lg rounded-2xl bg-gray-900/95 border-white/[0.15] shadow-2xl shadow-black/50"
                />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary transition-colors"
                >
                  <X className="size-5" />
                </button>
              </div>
            </form>
            <div className="mt-3 flex items-center gap-2 text-xs text-text-muted px-2">
              <span>试试搜索:</span>
              {["GPT-5", "Transformer架构", "多模态模型", "AI Agent", "Llama 4"].map((term) => (
                <button
                  key={term}
                  onClick={() => {
                    setQuery(term);
                    router.push(`/search?q=${encodeURIComponent(term)}`);
                    setOpen(false);
                  }}
                  className="px-2 py-1 rounded-md border border-white/[0.08] hover:bg-white/[0.06] hover:border-white/[0.15] transition-all"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
