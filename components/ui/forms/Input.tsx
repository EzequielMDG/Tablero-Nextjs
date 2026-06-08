import { forwardRef } from "react"
import { cn } from "@/lib/utils"

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string
  helper?: string
  error?: string
  success?: string
  sizing?: "sm" | "md" | "lg"
  leftAddon?: React.ReactNode
  rightAddon?: React.ReactNode
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
  errorBorderOnly?: boolean
}

const sizes = {
  sm: "py-2 px-3 text-sm/6 rounded-md",
  md: "py-3 px-4 text-base/6 rounded-lg",
  lg: "py-4 px-5 text-base/7 rounded-xl",
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, helper, error, success, sizing = "md",errorBorderOnly, className,
     leftAddon, rightAddon, leftIcon, rightIcon, id, required, ...props }, ref) => {
    const inputId = id ?? label?.toLowerCase().replace(/\s+/g, "-")
    const inputEl = (
      <input
    ref={ref}
    id={inputId}
    required={required}
    className={cn(
      "w-full  border bg-transparent transition-all duration-300",
      "placeholder:text-zinc-500 dark:placeholder:text-zinc-400 text-current",
      "focus:outline-none focus:ring-3",
      "disabled:cursor-not-allowed disabled:bg-zinc-500/10 disabled:text-zinc-400",
      "read-only:bg-zinc-500/10 read-only:cursor-default",
      sizes[sizing],
      error
        ? "border-red-500 focus:border-red-500 focus:ring-red-500/15"
        : success
        ? "border-green-600 focus:border-green-600 focus:ring-green-600/15"
        : "border-zinc-300 dark:border-zinc-600 focus:border-primary focus:ring-primary/15",
      leftAddon && "rounded-s-none border-s-0",
      rightAddon && "rounded-e-none border-e-0",
      leftIcon && "ps-9",
      rightIcon && "pe-9",
      className,
    )}
    {...props}
  />
    )

    return (
      <div className="flex flex-col gap-1">
        {label && (
          <label htmlFor={inputId} className="text-sm text-zinc-700 dark:text-zinc-300 block mb-1">
            {label}
            {required && <span className="text-red-500 ml-0.5">*</span>}
          </label>
        )}

        <div className="flex">
          {leftAddon && (
            <span className="flex items-center px-3 text-sm
              bg-zinc-50 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-600 rounded-s-md whitespace-nowrap">
              {leftAddon}
            </span>
          )}
          <div className="relative flex-1">
            {leftIcon && (
              <span className="absolute leading-none flex items-center justify-center left-2.5 top-1/2 -translate-y-1/2">
                {leftIcon}
              </span>
            )}
            {inputEl}
            {rightIcon && (
              <span className="absolute leading-none flex items-center justify-center right-2.5 top-1/2 -translate-y-1/2">
                {rightIcon}
              </span>
            )}
          </div>
          {rightAddon && (
            <span className="flex items-center px-3 text-sm
              bg-zinc-50 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-600 rounded-r-md whitespace-nowrap">
              {rightAddon}
            </span>
          )}
        </div>

        {(helper || (error && !errorBorderOnly) || success) && (
  <p className={cn(
    "text-xs",
    error ? "text-red-600" : success ? "text-green-700" : "text-zinc-500 dark:text-zinc-400",
  )}>
    {error ?? success ?? helper}
  </p>
)}
      </div>
    )
  }
)
Input.displayName = "Input"