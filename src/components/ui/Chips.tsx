import { cn } from '@/lib/utils'

export function Chips({ items, className }: { items: string[]; className?: string }) {
  if (!items.length) return null
  return (
    <ul className={cn('flex flex-wrap gap-2', className)}>
      {items.map((item) => (
        <li key={item} className="rounded-md border border-line bg-raised/60 px-2.5 py-1 text-sm text-fg">
          {item}
        </li>
      ))}
    </ul>
  )
}
