// components/forms/FormSignUp.tsx
"use client"

import { useState } from "react"
import Link from "next/link"
import { UserIcon, EnvelopeIcon, LockIcon, EyeIcon, EyeSlashIcon } from "@phosphor-icons/react"
import { Input } from "@/components/ui/forms/Input"
import { Checkbox } from "@/components/ui/forms/Checkbox"
import ButtonHoverText from "@/components/ui/buttons/ButtonHoverText"

// ── types ──────────────────────────────────────────────────────────────────────

export type SignUpValues = {
  username: string
  email: string
  password: string
  acceptTerms: boolean
}

type FormSignUpProps = {
  onSubmit?: (values: SignUpValues) => void | Promise<void>
  loading?: boolean
  className?: string
}

// ── component ──────────────────────────────────────────────────────────────────

export default function FormSignUp({ onSubmit, loading = false, className }: FormSignUpProps) {
  const [values, setValues] = useState<SignUpValues>({
    username: "",
    email: "",
    password: "",
    acceptTerms: false,
  })

  const [errors, setErrors] = useState<Partial<Record<keyof SignUpValues, string>>>({})
  const [showPassword, setShowPassword] = useState(false)

  const set = (field: keyof SignUpValues) =>
    (e: React.ChangeEvent<HTMLInputElement>) =>
      setValues(prev => ({ ...prev, [field]: e.target.value }))

  function validate(): boolean {
    const next: typeof errors = {}
    if (!values.username.trim())                  next.username = "Username is required."
    else if (values.username.length < 3)          next.username = "Must be at least 3 characters."
    if (!values.email.trim())                     next.email    = "Email is required."
    else if (!/\S+@\S+\.\S+/.test(values.email)) next.email    = "Enter a valid email address."
    if (!values.password)                         next.password = "Password is required."
    else if (values.password.length < 8)          next.password = "Must be at least 8 characters."
    if (!values.acceptTerms) next.acceptTerms = "You must accept the terms to continue."
    setErrors(next)
    return Object.keys(next).length === 0
  }

  async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!validate()) return
    await onSubmit?.(values)
  }

  return (
    <form onSubmit={handleSubmit} noValidate className={className}>
      <div className="flex flex-col gap-5">

        {/* username */}
        <Input
          label="Username"
          placeholder="johndoe"
          autoComplete="username"
          value={values.username}
          onChange={set("username")}
          error={errors.username}
          leftIcon={<UserIcon size={16} />}
        />

        {/* email */}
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

        {/* password */}
        <Input
          label="Password"
          type={showPassword ? "text" : "password"}
          placeholder="Min. 8 characters"
          autoComplete="new-password"
          value={values.password}
          onChange={set("password")}
          error={errors.password}
          leftIcon={<LockIcon size={16} />}
          rightIcon={
            <button
              type="button"
              onClick={() => setShowPassword(v => !v)}
              className="cursor-pointer"
              tabIndex={-1}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeSlashIcon size={16} /> : <EyeIcon size={16} />}
            </button>
          }
        />

        {/*Terms & conditions*/}
        <div className="flex items-start gap-2.5">
  <Checkbox
    id="acceptTerms"
    checked={values.acceptTerms}
    onChange={() => setValues(prev => ({ ...prev, acceptTerms: !prev.acceptTerms }))}
  />
  <label htmlFor="acceptTerms" className="text-sm leading-snug cursor-pointer">
    I agree to the{" "}
    <Link href="#" className="text-primary hover:underline decoration-dotted decoration-[0.05rem] underline-offset-[0.25rem]">
      Terms & Conditions
    </Link>
    {" "}and{" "}
    <Link href="#" className="text-primary hover:underline decoration-dotted decoration-[0.05rem] underline-offset-[0.25rem]">
      Privacy Policy
    </Link>
  </label>
</div>
{errors.acceptTerms && (
  <p className="text-xs text-red-600 -mt-1">{errors.acceptTerms}</p>
)}

        {/* submit */}
        <ButtonHoverText
          type="submit"
          disabled={loading}
          className="bg-primary hover:bg-primary-deep text-white active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
        >
          {loading ? "Creating account..." : "Create account"}
        </ButtonHoverText>

        {/* sign in link */}
        <p className="text-center text-sm">
          Already have an account?{" "}
          <Link
            href="/signin"
            className="text-primary font-medium hover:underline decoration-dotted decoration-[0.05rem] underline-offset-[0.25rem] transition-colors"
          >
            Sign in
          </Link>
        </p>
      </div>
    </form>
  )
}