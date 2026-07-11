'use client'
import { useState } from 'react'
import { Send, Loader2, Check } from 'lucide-react'

type Status = 'idle' | 'loading' | 'success' | 'error'

export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle')
  const [form, setForm]     = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validate = () => {
    const e: Record<string, string> = {}
    if (!form.name.trim())    e.name    = 'Name is required'
    if (!form.email.trim())   e.email   = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email'
    if (!form.message.trim()) e.message = 'Message is required'
    return e
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setErrors({})
    setStatus('loading')
    try {
      // Replace with your preferred form handler (Formspree, Resend, etc.)
      await new Promise((r) => setTimeout(r, 1500))
      setStatus('success')
      setForm({ name: '', email: '', subject: '', message: '' })
    } catch {
      setStatus('error')
    }
  }

  const Field = ({ name, label, type = 'text', rows }: { name: string; label: string; type?: string; rows?: number }) => (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-[var(--text-secondary)] mb-1.5">
        {label}
      </label>
      {rows ? (
        <textarea
          id={name}
          name={name}
          rows={rows}
          value={form[name as keyof typeof form]}
          onChange={(e) => setForm((f) => ({ ...f, [name]: e.target.value }))}
          className="w-full px-4 py-3 rounded-xl glass border border-[var(--border-default)] bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-brand-500/60 resize-none transition-colors"
          placeholder={`Your ${label.toLowerCase()}…`}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          value={form[name as keyof typeof form]}
          onChange={(e) => setForm((f) => ({ ...f, [name]: e.target.value }))}
          className="w-full px-4 py-3 rounded-xl glass border border-[var(--border-default)] bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-brand-500/60 transition-colors"
          placeholder={`Your ${label.toLowerCase()}…`}
        />
      )}
      {errors[name] && <p className="mt-1 text-xs text-red-400">{errors[name]}</p>}
    </div>
  )

  if (status === 'success') {
    return (
      <div className="glass border border-green-500/30 rounded-2xl p-12 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-500/15 border border-green-500/25 mx-auto mb-4">
          <Check className="h-8 w-8 text-green-400" />
        </div>
        <h3 className="heading-md text-[var(--text-primary)] mb-2">Message sent!</h3>
        <p className="text-[var(--text-secondary)]">I'll get back to you within 24 hours.</p>
        <button onClick={() => setStatus('idle')} className="mt-6 text-sm text-brand-400 hover:text-brand-300 transition-colors">
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="glass border border-[var(--border-default)] rounded-2xl p-8 space-y-5"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field name="name"  label="Name" />
        <Field name="email" label="Email" type="email" />
      </div>
      <Field name="subject" label="Subject" />
      <Field name="message" label="Message" rows={6} />

      {status === 'error' && (
        <p className="text-sm text-red-400">Something went wrong. Please email me directly.</p>
      )}

      <button
        type="submit"
        disabled={status === 'loading'}
        className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold bg-brand-600 hover:bg-brand-500 text-white shadow-glow-sm transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {status === 'loading' ? (
          <><Loader2 className="h-5 w-5 animate-spin" aria-hidden />Sending…</>
        ) : (
          <><Send className="h-5 w-5" aria-hidden />Send Message</>
        )}
      </button>
    </form>
  )
}
