import type { Profile } from '@/types'
import { Section } from '@/components/ui/Section'

export function About({ profile }: { profile: Profile }) {
  return (
    <Section id="about" title="About">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="space-y-5 text-lg leading-relaxed text-muted lg:col-span-7">
          {profile.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div className="space-y-10 lg:col-span-5">
          <div>
            <h3 className="mb-4 font-semibold">Where I focus</h3>
            <ul className="space-y-5">
              {profile.focus.map((item) => (
                <li key={item.title} className="border-l-2 border-accent pl-4">
                  <p className="font-medium">{item.title}</p>
                  <p className="mt-1 text-muted">{item.description}</p>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold">Education</h3>
            <ul className="space-y-4">
              {profile.education.map((item) => (
                <li key={item.institution}>
                  <p className="font-medium">{item.degree}</p>
                  <p className="text-muted">
                    {item.institution}, {item.place}
                  </p>
                  <p className="text-sm text-muted">{item.period}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  )
}
