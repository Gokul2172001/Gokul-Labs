import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { format } from 'date-fns'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: string, fmt = 'MMM dd, yyyy'): string {
  return format(new Date(date), fmt)
}

export function uniqueTags(items: { tags: string[] }[]): string[] {
  return Array.from(new Set(items.flatMap((i) => i.tags))).sort()
}
