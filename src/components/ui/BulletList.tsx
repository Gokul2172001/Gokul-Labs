export function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li
          key={item}
          className="relative pl-5 leading-relaxed text-muted before:absolute before:left-0 before:top-[0.8em] before:h-px before:w-3 before:bg-accent"
        >
          {item}
        </li>
      ))}
    </ul>
  )
}
