'use client'

import { Send } from 'lucide-react'
import { useId, type FormEvent } from 'react'
import { site } from '@/lib/portfolio-data'

const fieldClassName =
  'w-full rounded-xl border border-border bg-background/60 px-4 py-3 text-foreground placeholder:text-muted-foreground/60 transition-colors focus:border-accent/60 focus:outline-none'

export function ContactForm() {
  const nameId = useId()
  const emailId = useId()
  const messageId = useId()

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = String(formData.get('name') ?? '').trim()
    const senderEmail = String(formData.get('email') ?? '').trim()
    const message = String(formData.get('message') ?? '').trim()

    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`)
    const body = encodeURIComponent(`${message}\n\nFrom: ${name} <${senderEmail}>`)
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label htmlFor={nameId} className="mb-2 block text-sm font-medium">
          Name
        </label>
        <input
          id={nameId}
          name="name"
          type="text"
          autoComplete="name"
          required
          maxLength={100}
          placeholder="Your name"
          className={fieldClassName}
        />
      </div>

      <div>
        <label htmlFor={emailId} className="mb-2 block text-sm font-medium">
          Email
        </label>
        <input
          id={emailId}
          name="email"
          type="email"
          autoComplete="email"
          required
          maxLength={254}
          placeholder="you@example.com"
          className={fieldClassName}
        />
      </div>

      <div>
        <label htmlFor={messageId} className="mb-2 block text-sm font-medium">
          Message
        </label>
        <textarea
          id={messageId}
          name="message"
          required
          rows={5}
          maxLength={2000}
          placeholder="How can I help?"
          className={`${fieldClassName} resize-y`}
        />
      </div>

      <button
        type="submit"
        className="brand-gradient-bg inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl font-semibold text-background transition-transform duration-300 hover:-translate-y-0.5 sm:w-auto sm:px-6"
      >
        <Send className="size-4" aria-hidden="true" />
        Send Message
      </button>
      <p className="text-sm text-muted-foreground">
        Your default email app opens with this message ready to send.
      </p>
    </form>
  )
}
