import { Settings, Bell, Globe, Palette, Database } from "lucide-react";
import { Separator } from "@/components/ui/separator";

export default function SettingsPage() {
  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <div className="size-10 rounded-xl bg-gradient-to-br from-gray-500 to-gray-400 flex items-center justify-center">
          <Settings className="size-5 text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-text-primary">设置</h1>
          <p className="text-text-secondary mt-1">管理偏好和数据源</p>
        </div>
      </div>

      <div className="glass-card divide-y divide-white/[0.06]">
        <SettingRow
          icon={Bell}
          title="邮件简报"
          description="每天早上8点发送AI资讯摘要到你的邮箱"
          action={
            <span className="text-sm text-text-muted">即将推出</span>
          }
        />
        <SettingRow
          icon={Globe}
          title="语言偏好"
          description="内容显示语言设置"
          action={
            <span className="text-sm text-text-muted">中文 / English</span>
          }
        />
        <SettingRow
          icon={Palette}
          title="主题外观"
          description="深色主题是唯一的选择（目前）"
          action={
            <span className="text-sm text-accent-primary">Dark Mode</span>
          }
        />
        <SettingRow
          icon={Database}
          title="数据源管理"
          description="管理20+ AI信息数据源"
          action={
            <span className="text-sm text-cyan-400">20个活跃源</span>
          }
        />
      </div>
    </div>
  );
}

function SettingRow({
  icon: Icon,
  title,
  description,
  action,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  action: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between p-5 first:rounded-t-2xl last:rounded-b-2xl">
      <div className="flex items-center gap-4">
        <div className="size-9 rounded-lg bg-white/[0.04] border border-white/[0.06] flex items-center justify-center">
          <Icon className="size-4 text-text-secondary" />
        </div>
        <div>
          <p className="text-sm font-medium text-text-primary">{title}</p>
          <p className="text-xs text-text-muted mt-0.5">{description}</p>
        </div>
      </div>
      <div>{action}</div>
    </div>
  );
}
