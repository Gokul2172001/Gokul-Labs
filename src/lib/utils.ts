import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { format, formatDistanceToNow } from 'date-fns'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: string, fmt = 'MMM dd, yyyy'): string {
  return format(new Date(date), fmt)
}

export function formatDateRelative(date: string): string {
  return formatDistanceToNow(new Date(date), { addSuffix: true })
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function truncate(text: string, length = 160): string {
  if (text.length <= length) return text
  return text.slice(0, length).trimEnd() + '…'
}

export function groupBy<T>(arr: T[], key: keyof T): Record<string, T[]> {
  return arr.reduce((acc, item) => {
    const group = String(item[key])
    return { ...acc, [group]: [...(acc[group] ?? []), item] }
  }, {} as Record<string, T[]>)
}

export function sortByDate<T extends { date: string }>(
  arr: T[],
  order: 'asc' | 'desc' = 'desc',
): T[] {
  return [...arr].sort((a, b) => {
    const diff = new Date(b.date).getTime() - new Date(a.date).getTime()
    return order === 'desc' ? diff : -diff
  })
}

export function uniqueTags(items: { tags: string[] }[]): string[] {
  return [...new Set(items.flatMap((i) => i.tags))].sort()
}

export function randomId(): string {
  return Math.random().toString(36).slice(2, 9)
}

export const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
