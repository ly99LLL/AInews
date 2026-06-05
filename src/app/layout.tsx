import type { Metadata } from "next";
import { TooltipProvider } from "@/components/ui/tooltip";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "AINEWS — 实时AI信息聚合平台",
    template: "%s | AINEWS",
  },
  description:
    "实时追踪AI前沿动态。聚合全球AI新闻、研究论文、技术博客，精准垂直搜索，不再错过任何重要突破。",
  keywords: [
    "AINEWS",
    "AI新闻",
    "人工智能",
    "机器学习",
    "深度学习",
    "LLM",
    "大语言模型",
    "AI论文",
    "AI资讯聚合",
  ],
  authors: [{ name: "AINEWS" }],
  openGraph: {
    title: "AINEWS — 实时AI信息聚合平台",
    description: "实时追踪AI前沿动态，精准垂直搜索",
    siteName: "AINEWS",
    locale: "zh_CN",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN" className="dark" suppressHydrationWarning>
      <body className="font-sans antialiased">
        <TooltipProvider delayDuration={300}>
          {children}
        </TooltipProvider>
      </body>
    </html>
  );
}
