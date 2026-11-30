import { cn } from '@/lib/utils'

interface SectionProps {
  id: string
  title: string
  description?: string
  className?: string
  children: React.ReactNode
}

export function Section({ id, title, description, className, children }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn('scroll-mt-16 border-t border-line py-20 md:py-28', className)}
    >
      <div className="container-page">
        <div className="mb-12 max-w-2xl">
          <h2 id={`${id}-title`} className="text-h2">
            {title}
          </h2>
          {description && <p className="mt-4 text-lg text-muted">{description}</p>}
        </div>
        {children}
      </div>
    </section>
  )
}
