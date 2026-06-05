import { format, formatDistanceToNow, formatRelative, isToday, isYesterday, parseISO } from "date-fns";
import { zhCN } from "date-fns/locale";

export function formatDate(date: Date | string | null | undefined): string {
  if (!date) return "";
  const d = typeof date === "string" ? parseISO(date) : date;
  return format(d, "yyyy-MM-dd");
}

export function formatDateTime(date: Date | string | null | undefined): string {
  if (!date) return "";
  const d = typeof date === "string" ? parseISO(date) : date;
  return format(d, "yyyy-MM-dd HH:mm");
}

export function formatTimeAgo(date: Date | string | null | undefined): string {
  if (!date) return "";
  const d = typeof date === "string" ? parseISO(date) : date;
  return formatDistanceToNow(d, { addSuffix: true, locale: zhCN });
}

export function formatRelativeDate(date: Date | string | null | undefined): string {
  if (!date) return "";
  const d = typeof date === "string" ? parseISO(date) : date;
  return formatRelative(d, new Date(), { locale: zhCN });
}

export function formatSmartDate(date: Date | string | null | undefined): string {
  if (!date) return "";
  const d = typeof date === "string" ? parseISO(date) : date;

  if (isToday(d)) {
    const hours = formatDistanceToNow(d, { addSuffix: true, locale: zhCN });
    return hours;
  }

  if (isYesterday(d)) {
    return `昨天 ${format(d, "HH:mm")}`;
  }

  return format(d, "M月d日 HH:mm");
}

export function toBeijingTime(date: Date | string): Date {
  const d = typeof date === "string" ? parseISO(date) : date;
  return new Date(d.getTime() + 8 * 60 * 60 * 1000);
}
