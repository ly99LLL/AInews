import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-bg-base grid-bg flex items-center justify-center">
      <div className="fixed inset-0 pointer-events-none gradient-bg-subtle" />
      <div className="relative z-10 text-center space-y-6">
        <div className="text-8xl font-bold gradient-text">404</div>
        <h1 className="text-2xl font-bold text-text-primary">页面未找到</h1>
        <p className="text-text-secondary max-w-md">
          你寻找的页面可能已被移除或暂未创建。试试浏览我们的AI资讯聚合内容。
        </p>
        <div className="flex items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent-primary text-white text-sm font-medium hover:bg-accent-primary/90 transition-all"
          >
            <ArrowLeft className="size-4" />
            返回首页
          </Link>
          <Link
            href="/discover"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/[0.06] border border-white/[0.1] text-text-primary text-sm font-medium hover:bg-white/[0.1] transition-all"
          >
            <Compass className="size-4" />
            发现内容
          </Link>
        </div>
      </div>
    </div>
  );
}
