"use client"

import { useState } from "react"
import {ChatTextIcon, EnvelopeIcon, UserIcon, CheckIcon } from "@phosphor-icons/react"
import { Input } from "@/components/ui/forms/Input"
import { Select, type SelectOption } from "@/components/ui/forms/Select"
import ButtonHoverText from "@/components/ui/buttons/ButtonHoverText"

const SERVICES: SelectOption[] = [
  { value: "web_development",  label: "Web Development"  },
  { value: "mobile_app",       label: "Mobile App Development" },
  { value: "ui_ux_design",     label: "UI / UX Design"   },
  { value: "consulting",       label: "Tech Consulting"  },
]

export type ContactValues = {
  fullName: string
  email:    string
  subject:  string
  service:  SelectOption | null
  message:  string
}

type FormContactProps = {
  onSubmit?: (values: ContactValues) => void | Promise<void>
  loading?:  boolean
  className?: string
}

type ContactErrors = Partial<Record<keyof ContactValues, string>>

export default function FormContact({ onSubmit, loading = false, className }: FormContactProps) {
  const [values, setValues] = useState<ContactValues>({
    fullName: "",
    email:    "",
    subject:  "",
    service:  null,
    message:  "",
  })

  const [errors, setErrors] = useState<ContactErrors>({})
  const [sent, setSent]     = useState(false)

  const set = (field: keyof ContactValues) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setValues(prev => ({ ...prev, [field]: e.target.value }))
      if (errors[field]) setErrors(prev => ({ ...prev, [field]: undefined }))
    }

  function validate(): boolean {
    const next: ContactErrors = {}
    if (!values.fullName.trim())                  next.fullName = "Full name is required."
    else if (values.fullName.trim().length < 2)   next.fullName = "Must be at least 2 characters."
    if (!values.email.trim())                     next.email    = "Email is required."
    else if (!/\S+@\S+\.\S+/.test(values.email)) next.email    = "Enter a valid email address."
    if (!values.subject.trim())                   next.subject  = "Subject is required."
    if (!values.service)                          next.service  = "Please select a service."
    if (!values.message.trim())                   next.message  = "Message is required."
    else if (values.message.trim().length < 20)   next.message  = "Message must be at least 20 characters."
    setErrors(next)
    return Object.keys(next).length === 0
  }

  async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!validate()) return
    await onSubmit?.(values)
    setSent(true)
  }

  //success state
  if (sent) {
    return (
      <div className={className}>
        <div className="rounded-xl border border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-950/30 px-5 py-6 flex items-start gap-4">
          <CheckIcon
            size={32}
            className="text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5"
          />
          <div className="flex flex-col gap-1">
            <p className="text-lg font-semibold text-green-800 dark:text-green-300">
              Message sent successfully!
            </p>
            <p className="text-green-700 dark:text-green-400">
              Thank you for reaching out. We will respond within 24 hours on business days.
            </p>
          </div>
        </div>

        <ButtonHoverText
          type="button"
          onClick={() => {
            setSent(false)
            setValues({ fullName: "", email: "", subject: "", service: null, message: "" })
          }}
          className="mt-4 bg-primary text-white hover:bg-primary-deep"
        >
          Send another message
        </ButtonHoverText>
      </div>
    )
  }

  //default state
  return (
    <div className={className}>
      <form onSubmit={handleSubmit} noValidate>
        <div className="flex flex-col gap-5">

          {/* full name + email */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Input
              label="Full name"
              placeholder="John Doe"
              autoComplete="name"
              value={values.fullName}
              onChange={set("fullName")}
              error={errors.fullName}
              leftIcon={<UserIcon size={16} />}
            />
            <Input
              label="Email address"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              value={values.email}
              onChange={set("email")}
              error={errors.email}
              leftIcon={<EnvelopeIcon size={16} />}
            />
          </div>

          {/* subject + service */}
          <div className="grid grid-cols-1 gap-5">
            <Input
              label="Subject"
              placeholder="How can we help?"
              value={values.subject}
              onChange={set("subject")}
              error={errors.subject}
              leftIcon={<ChatTextIcon size={16} />}
            />
            <Select
              label="Service"
              placeholder="Select a service..."
              options={SERVICES}
              value={values.service}
              onChange={opt => {
                setValues(prev => ({ ...prev, service: opt }))
                if (errors.service) setErrors(prev => ({ ...prev, service: undefined }))
              }}
              error={errors.service}
            />
          </div>

          {/* message */}
          <div className="flex flex-col gap-1">
            <label className="text-sm text-zinc-700 dark:text-zinc-300 block mb-1">Message</label>
            <textarea
              rows={5}
              placeholder="Tell us about your project, goals, timeline, or anything else you'd like us to know..."
              value={values.message}
              onChange={set("message")}
              className={`w-full rounded-lg border bg-transparent px-4 py-3
                placeholder:text-zinc-400 resize-none
                transition-all duration-150
                focus:outline-none focus:ring-3
                disabled:cursor-not-allowed disabled:opacity-50
                ${errors.message
                  ? "border-red-500 focus:border-red-500 focus:ring-red-500/15"
                  : "border-zinc-300 dark:border-zinc-600 hover:border-zinc-400 dark:hover:border-zinc-500 focus:border-primary focus:ring-primary/15"
                }`}
            />
            {errors.message && (
              <p className="text-xs text-red-600">{errors.message}</p>
            )}
            <p className="text-xs text-zinc-500 dark:text-zinc-400 text-end">
              {values.message.length} / 20 min characters
            </p>
          </div>

          {/* submit */}
          <ButtonHoverText
            type="submit"
            disabled={loading}
            className="w-full disabled:opacity-60 disabled:cursor-not-allowed bg-primary text-white hover:bg-primary-deep cursor-pointer"
          >
            {loading ? "Sending message..." : "Send message"}
          </ButtonHoverText>

        </div>
      </form>
    </div>
  )
}