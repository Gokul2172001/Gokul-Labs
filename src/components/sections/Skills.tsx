import type { SkillGroup } from '@/types'
import { Section } from '@/components/ui/Section'
import { Chips } from '@/components/ui/Chips'

export function Skills({ groups }: { groups: SkillGroup[] }) {
  return (
    <Section
      id="skills"
      title="Technical skills"
      description="Grouped by what I use them for. Java, Selenium WebDriver, TestNG and REST Assured are listed last because I use them in personal projects and coursework."
    >
      <dl className="border-b border-line">
        {groups.map((group) => (
          <div key={group.id} className="grid gap-4 border-t border-line py-6 md:grid-cols-[15rem_1fr] md:gap-10">
            <dt>
              <span className="font-medium">{group.title}</span>
              {group.note && <span className="mt-1 block text-sm leading-snug text-muted">{group.note}</span>}
            </dt>
            <dd>
              <Chips items={group.items} />
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
