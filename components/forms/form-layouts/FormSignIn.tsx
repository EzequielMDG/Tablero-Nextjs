// components/forms/FormSignIn.tsx
"use client"

import { useState } from "react"
import Link from "next/link"
import { LockIcon, EyeIcon, EyeSlashIcon, EnvelopeIcon } from "@phosphor-icons/react"
import { Input } from "@/components/ui/forms/Input"
import { Checkbox } from "@/components/ui/forms/Checkbox"
import ButtonHoverText from "@/components/ui/buttons/ButtonHoverText"

// ── types ──────────────────────────────────────────────────────────────────────

export type SignInValues = {
    email: string
    password: string
    rememberMe: boolean
}

type FormSignInProps = {
    onSubmit?: (values: SignInValues) => void | Promise<void>
    loading?: boolean
    className?: string
}

// ── component ──────────────────────────────────────────────────────────────────

export default function FormSignIn({ onSubmit, loading = false, className }: FormSignInProps) {
    const [values, setValues] = useState<SignInValues>({
        email: "",
        password: "",
        rememberMe: false,
    })

    const [errors, setErrors] = useState<Partial<Record<keyof SignInValues, string>>>({})
    const [showPassword, setShowPassword] = useState(false)

    const set = (field: keyof SignInValues) =>
        (e: React.ChangeEvent<HTMLInputElement>) =>
            setValues(prev => ({ ...prev, [field]: e.target.value }))

    function validate(): boolean {
        const next: typeof errors = {}
        if (!values.email.trim()) next.email = "Email is required."
        else if (!/\S+@\S+\.\S+/.test(values.email)) next.email = "Enter a valid email address."
        if (!values.password) next.password = "Password is required."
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
                    placeholder="Enter your password"
                    autoComplete="current-password"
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

                {/* remember me + forgot password */}
                <div className="flex items-center justify-between">
                    <Checkbox
                        label="Remember me"
                        checked={values.rememberMe}
                        onChange={() => setValues(prev => ({ ...prev, rememberMe: !prev.rememberMe }))}
                    />
                    <Link
                        href="/forgot-password"
                        className="text-sm text-primary hover:underline decoration-dotted decoration-[0.05rem] underline-offset-[0.25rem] transition-colors"
                    >
                        Forgot password?
                    </Link>
                </div>

                {/* submit */}
                <ButtonHoverText
                    type="submit"
                    disabled={loading}
                    className="bg-primary hover:bg-primary-deep active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed text-white cursor-pointer"
                >
                    {loading ? "Signing in..." : "Sign in"}
                </ButtonHoverText>

                {/* sign up link */}
                <p className="text-center text-sm">
                    Don&apos;t have an account?{" "}
                    <Link
                        href="/signup"
                        className="text-primary font-medium hover:underline decoration-dotted decoration-[0.05rem] underline-offset-[0.25rem] transition-colors"
                    >
                        Create one
                    </Link>
                </p>

            </div>
        </form>
    )
}