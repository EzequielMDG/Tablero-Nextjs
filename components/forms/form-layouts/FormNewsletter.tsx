// components/forms/FormNewsletter.tsx
"use client"

import { useState } from "react"
import { CheckCircleIcon } from "@phosphor-icons/react"
import { Input } from "@/components/ui/forms/Input"
import ButtonHoverText from "@/components/ui/buttons/ButtonHoverText"
// ── types ──────────────────────────────────────────────────────────────────────

export type NewsletterValues = {
  email: string
}

type FormNewsletterProps = {
  onSubmit?: (values: NewsletterValues) => void | Promise<void>
  loading?: boolean
  placeholder?: string
  buttonLabel?: string
  successMessage?: string
  className?: string
}

// ── component ──────────────────────────────────────────────────────────────────

export default function FormNewsletter({
  onSubmit,
  loading = false,
  placeholder = "you@example.com",
  buttonLabel = "Subscribe",
  successMessage = "You're subscribed! Check your inbox for a confirmation.",
  className,
}: FormNewsletterProps) {
  const [email, setEmail] = useState("")
  const [error, setError] = useState("")
  const [sent, setSent]   = useState(false)

  function validate(): boolean {
    if (!email.trim())                   { setError("Email is required.");           return false }
    if (!/\S+@\S+\.\S+/.test(email))    { setError("Enter a valid email address."); return false }
    setError("")
    return true
  }

  async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!validate()) return
    await onSubmit?.({ email })
    setSent(true)
  }

  // ── success state ────────────────────────────────────────────────
  if (sent) {
    return (
      <div className={className}>
        <div className="flex items-center justify-center gap-2.5 p-4 rounded-xl bg-green-50 text-green-700">
          <CheckCircleIcon
            size={18}
            weight="fill"
            className="text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0"
          />
          <p className="text-lg">{successMessage}</p>
        </div>
      </div>
    )
  }

  // ── default state ────────────────────────────────────────────────
  return (
    <form onSubmit={handleSubmit} noValidate className={className}>
      <div className="flex flex-col gap-2">

        {/* input + button row */}
        <div className="flex gap-2 items-center">
          <div className="flex-1">
            <Input id="email"
              type="email"
              placeholder={placeholder}
              autoComplete="email"
              value={email}
              error={error}
              errorBorderOnly
              onChange={e => { setEmail(e.target.value); if (error) setError("") }}
            />
          </div>
          <ButtonHoverText
            type="submit"
            disabled={loading}
            className="bg-primary hover:bg-primary-deep disabled:opacity-60 disabled:cursor-not-allowed text-white whitespace-nowrap cursor-pointer shrink-0"
          >
            {loading ? "Subscribing..." : buttonLabel}
          </ButtonHoverText>
        </div>

        {/* validation */}
        {error && (
          <p className="text-sm text-start text-red-600">{error}</p>
        )}

      </div>
    </form>
  )
}