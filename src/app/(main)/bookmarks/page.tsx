import { Bookmark } from "lucide-react";

export const dynamic = "force-dynamic";

export default function BookmarksPage() {
  return (
    <div className="max-w-[1400px] mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <div className="size-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center">
          <Bookmark className="size-5 text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-text-primary">我的收藏</h1>
          <p className="text-text-secondary mt-1">已保存的文章和论文</p>
        </div>
      </div>

      <div className="glass-card p-16 text-center">
        <Bookmark className="size-16 text-text-muted mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-text-primary mb-2">收藏夹是空的</h3>
        <p className="text-text-secondary max-w-md mx-auto">
          浏览文章时点击书签图标即可收藏。登录后可在任意设备同步你的收藏。
        </p>
      </div>
    </div>
  );
}
