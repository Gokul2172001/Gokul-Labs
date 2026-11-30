import type { Achievements as AchievementsContent } from '@/types'
import { Section } from '@/components/ui/Section'

export function Achievements({ data }: { data: AchievementsContent }) {
  const longest = Math.max(...data.runtime.map((r) => r.minutes))

  return (
    <Section
      id="achievements"
      title="Achievements and results"
      description="Outcomes from the ACCURA automation suite, plus the learning and writing I do outside work."
    >
      <div className="grid gap-14 lg:grid-cols-12">
        <figure className="lg:col-span-7" aria-labelledby="runtime-title">
          <figcaption id="runtime-title" className="mb-6 font-semibold">
            {data.runtimeTitle}
          </figcaption>
          <ul className="space-y-5">
            {data.runtime.map((row) => (
              <li key={row.label} className="grid gap-1.5 sm:grid-cols-[13rem_1fr] sm:items-center sm:gap-4">
                <span className="text-sm">{row.label}</span>
                <div className="flex items-center gap-3">
                  <div className="flex-1" aria-hidden>
                    <div
                      className={row.kind === 'suite' ? 'h-3 rounded-sm bg-accent' : 'h-3 rounded-sm bg-info'}
                      style={{ width: `${(row.minutes / longest) * 100}%` }}
                    />
                  </div>
                  <span className="w-[8.5rem] shrink-0 text-sm text-muted">{row.display}</span>
                </div>
              </li>
            ))}
          </ul>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted" aria-label="Chart legend">
            <li className="flex items-center gap-2">
              <span aria-hidden className="h-2.5 w-2.5 rounded-sm bg-accent" />
              Single suite
            </li>
            <li className="flex items-center gap-2">
              <span aria-hidden className="h-2.5 w-2.5 rounded-sm bg-info" />
              Combined run
            </li>
          </ul>
          <p className="mt-3 text-sm text-muted">{data.runtimeNote}</p>
        </figure>

        <div className="lg:col-span-5">
          <h3 className="mb-6 font-semibold">Quality results</h3>
          <ul className="space-y-6">
            {data.results.map((result) => (
              <li key={result.title} className="border-l-2 border-accent pl-4">
                <p className="font-medium">{result.title}</p>
                <p className="mt-1 leading-relaxed text-muted">{result.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-16 grid gap-12 border-t border-line pt-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h3 className="mb-6 font-semibold">Learning and writing</h3>
          <ul className="grid gap-6 sm:grid-cols-3">
            {data.stats.map((stat) => (
              <li key={stat.label}>
                <a href={stat.href} target="_blank" rel="noopener noreferrer" className="group block">
                  <span className="block text-3xl font-semibold tracking-tight">{stat.value}</span>
                  <span className="mt-1 block text-sm text-muted underline decoration-line underline-offset-4 group-hover:decoration-accent">
                    {stat.label}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-5">
          <h3 className="mb-6 font-semibold">Courses</h3>
          <ul className="space-y-4">
            {data.certifications.map((cert) => (
              <li key={cert.title}>
                <p className="font-medium">{cert.title}</p>
                <p className="text-sm text-muted">{cert.issuer}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}
