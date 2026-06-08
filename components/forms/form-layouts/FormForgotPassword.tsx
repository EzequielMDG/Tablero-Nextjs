"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeftIcon, EnvelopeIcon } from "@phosphor-icons/react"
import { Input } from "@/components/ui/forms/Input"
import ButtonHoverText from "@/components/ui/buttons/ButtonHoverText"

//types
export type ForgotPasswordValues = {
  email: string
}

type FormForgotPasswordProps = {
  onSubmit?: (values: ForgotPasswordValues) => void | Promise<void>
  loading?: boolean
  className?: string
}

//component

export default function FormForgotPassword({ onSubmit, loading = false, className }: FormForgotPasswordProps) {
  const [email, setEmail]   = useState("")
  const [error, setError]   = useState("")
  const [sent, setSent]     = useState(false)

  function validate(): boolean {
    if (!email.trim())                    { setError("Email is required.");            return false }
    if (!/\S+@\S+\.\S+/.test(email))     { setError("Enter a valid email address.");  return false }
    setError("")
    return true
  }

  async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!validate()) return
    await onSubmit?.({ email })
    setSent(true)
  }

  //success state
  if (sent) {
    return (
      <div className={className}>
        <div className="flex flex-col items-center gap-6 text-center py-2">
          <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center">
            <EnvelopeIcon size={32} className="text-white" />
          </div>
          <div className="flex flex-col gap-1">
            <p className="text-xl mb-2 font-semibold">Check your inbox</p>
            <p className="text-sm">
              We sent a reset link to <span className="font-medium">{email}</span>.
              Check your spam folder if you don&apos;t see it.
            </p>
          </div>
          <ButtonHoverText
            type="button" size="large"
            onClick={() => { setSent(false); setEmail("") }}
            className="bg-primary text-white hover:bg-primary-deep"
          >
            Try a different email
          </ButtonHoverText>
        </div>

        <div className="mt-6 pt-6 border-t border-zinc-200 dark:border-zinc-800 text-center">
          <Link
            href="/signin"
            className="inline-flex items-center gap-1.5 text-primary hover:underline decoration-dotted decoration-[0.05rem] underline-offset-[0.25rem] transition-colors"
          >
            <ArrowLeftIcon size={14} />
            Back to sign in
          </Link>
        </div>
      </div>
    )
  }

  //default state
  return (
    <form onSubmit={handleSubmit} noValidate className={className}>
      <div className="flex flex-col gap-5">

        {/* email */}
        <Input
          label="Email address"
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          value={email}
          onChange={e => { setEmail(e.target.value); if (error) setError("") }}
          error={error}
          leftIcon={<EnvelopeIcon size={16} />}
        />

        {/* submit */}
        <ButtonHoverText
          type="submit"
          disabled={loading}
          className="bg-primary text-white hover:bg-primary-deep disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
        >
          {loading ? "Sending reset link..." : "Send reset link"}
        </ButtonHoverText>

        {/* back to sign in */}
        <div className="text-center">
          <Link
            href="/signin"
            className="inline-flex items-center gap-1.5 text-primary hover:underline decoration-dotted decoration-[0.05rem] underline-offset-[0.25rem] transition-colors"
          >
            <ArrowLeftIcon size={14} />
            Back to sign in
          </Link>
        </div>

      </div>
    </form>
  )
}