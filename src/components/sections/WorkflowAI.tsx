import type { WorkflowContent } from '@/types'
import { Section } from '@/components/ui/Section'
import { Chips } from '@/components/ui/Chips'

// The one fixed-dark band on the page: Deep Slate over Midnight Navy cards,
// in both themes, to set the automation work apart from the test work.
export function WorkflowAI({ workflow }: { workflow: WorkflowContent }) {
  return (
    <Section
      id="workflow"
      title="Workflow automation and AI integration"
      description={workflow.intro}
      className="scope-dark bg-surface text-fg"
    >
      <h3 className="mb-6 text-lg font-semibold">{workflow.pipelineTitle}</h3>
      <ol className="grid gap-8 md:grid-cols-4">
        {workflow.pipeline.map((step) => (
          <li key={step.label} className="relative border-t border-line pt-6">
            <span aria-hidden className="absolute -top-[5px] left-0 h-[9px] w-[9px] rounded-full bg-accent" />
            <p className="font-medium">{step.label}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted">{step.detail}</p>
          </li>
        ))}
      </ol>

      <ul className="mt-16 grid gap-5 md:grid-cols-3">
        {workflow.items.map((item) => (
          <li key={item.id} className="rounded-lg border border-line bg-bg p-6">
            <h3 className="font-semibold">{item.title}</h3>
            <p className="mt-2 leading-relaxed text-muted">{item.description}</p>
            <Chips items={item.tags} className="mt-4" />
          </li>
        ))}
      </ul>
    </Section>
  )
}
