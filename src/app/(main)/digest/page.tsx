import { DigestDashboard } from "@/components/digest/digest-dashboard";
import { Sparkles } from "lucide-react";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "每日简报",
  description: "AI生成的每日AI资讯摘要 — 一目了然了解AI领域最新动态",
};

export default function DigestPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="size-10 rounded-xl bg-gradient-to-br from-violet-500 to-cyan-400 flex items-center justify-center">
          <Sparkles className="size-5 text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-text-primary">今日早报</h1>
          <p className="text-text-secondary mt-1">AI智能分析 · 一目了然了解AI领域昨日动态</p>
        </div>
      </div>

      <DigestDashboard />
    </div>
  );
}
