"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils/cn";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Sparkles,
  TrendingUp,
  FileText,
  Newspaper,
  Bookmark,
  Search,
  Settings,
  ChevronLeft,
  ChevronRight,
  Brain,
  Eye,
  MessageSquare,
  Bot,
  Shield,
  Layers,
  TrendingUpIcon,
  Wand2,
  Cpu,
  Zap,
} from "lucide-react";
import { useState } from "react";

const mainNav = [
  { href: "/", label: "实时动态", icon: Zap, exact: true },
  { href: "/discover", label: "发现", icon: Newspaper },
  { href: "/trending", label: "趋势热点", icon: TrendingUp },
  { href: "/papers", label: "研究论文", icon: FileText },
  { href: "/digest", label: "每日简报", icon: Sparkles },
  { href: "/bookmarks", label: "我的收藏", icon: Bookmark },
];

const categoryNav = [
  { href: "/category/llm", label: "大语言模型", icon: Brain, color: "text-purple-400" },
  { href: "/category/computer-vision", label: "计算机视觉", icon: Eye, color: "text-orange-400" },
  { href: "/category/nlp", label: "自然语言处理", icon: MessageSquare, color: "text-green-400" },
  { href: "/category/robotics", label: "机器人", icon: Bot, color: "text-red-400" },
  { href: "/category/ai-agents", label: "AI Agent", icon: Sparkles, color: "text-cyan-400" },
  { href: "/category/multimodal", label: "多模态AI", icon: Layers, color: "text-pink-400" },
  { href: "/category/generative-ai", label: "生成式AI", icon: Wand2, color: "text-teal-400" },
  { href: "/category/ai-infrastructure", label: "AI基础设施", icon: Cpu, color: "text-indigo-400" },
  { href: "/category/ai-ethics", label: "AI伦理", icon: Shield, color: "text-yellow-400" },
];

export function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 z-40 h-screen flex flex-col border-r border-white/[0.06] bg-black/40 backdrop-blur-2xl transition-all duration-300",
        collapsed ? "w-[68px]" : "w-[240px]"
      )}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 h-16 border-b border-white/[0.06]">
        <div className="size-9 rounded-xl bg-gradient-to-br from-violet-500 to-cyan-400 flex items-center justify-center shrink-0">
          <Zap className="size-5 text-white" />
        </div>
        {!collapsed && (
          <Link href="/" className="text-lg font-bold tracking-tight gradient-text">
            AINEWS
          </Link>
        )}
      </div>

      {/* Navigation */}
      <ScrollArea className="flex-1 px-3 py-4">
        <nav className="space-y-1">
          {mainNav.map((item) => {
            const isActive = item.exact
              ? pathname === item.href
              : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200 group",
                  isActive
                    ? "bg-accent-primary/15 text-accent-primary"
                    : "text-text-secondary hover:text-text-primary hover:bg-white/[0.05]"
                )}
              >
                <item.icon className={cn("size-5 shrink-0", isActive && "text-accent-primary")} />
                {!collapsed && <span>{item.label}</span>}
                {collapsed && (
                  <span className="absolute left-16 bg-gray-900 text-xs px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50">
                    {item.label}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        <Separator className="my-3" />

        {/* Categories */}
        {!collapsed && (
          <p className="px-3 text-xs font-medium text-text-muted uppercase tracking-wider mb-2 mt-4">
            垂直领域
          </p>
        )}
        <nav className="space-y-1">
          {categoryNav.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-all duration-200 group",
                  isActive
                    ? "bg-white/[0.06]"
                    : "text-text-muted hover:text-text-primary hover:bg-white/[0.04]"
                )}
              >
                <item.icon className={cn("size-4 shrink-0", item.color)} />
                {!collapsed && <span className="text-xs">{item.label}</span>}
              </Link>
            );
          })}
        </nav>
      </ScrollArea>

      {/* Footer */}
      <div className="p-3 border-t border-white/[0.06]">
        <Link
          href="/search"
          className={cn(
            "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-text-secondary hover:text-text-primary hover:bg-white/[0.05] transition-all",
          )}
        >
          <Search className="size-5 shrink-0" />
          {!collapsed && <span>搜索</span>}
        </Link>
        <Link
          href="/settings"
          className={cn(
            "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-text-secondary hover:text-text-primary hover:bg-white/[0.05] transition-all",
          )}
        >
          <Settings className="size-5 shrink-0" />
          {!collapsed && <span>设置</span>}
        </Link>
      </div>

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-20 size-6 rounded-full bg-gray-800 border border-white/[0.1] flex items-center justify-center hover:bg-gray-700 transition-colors"
      >
        {collapsed ? (
          <ChevronRight className="size-3 text-text-muted" />
        ) : (
          <ChevronLeft className="size-3 text-text-muted" />
        )}
      </button>
    </aside>
  );
}
