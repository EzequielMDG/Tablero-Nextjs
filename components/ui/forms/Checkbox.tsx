"use client"
import { forwardRef } from "react"
import { cn } from "@/lib/utils"

type CheckboxProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> & {
  label?: string
  description?: string
  helper?: string
  variant?: "checkbox" | "switch"
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, description, helper, variant = "checkbox", className, id, disabled, checked, ...props }, ref) => {
    const checkId = id ?? (label ? `checkbox-${label.toLowerCase().replace(/\s+/g, "-")}` : undefined)

    // ── switch variant ─────────────────────────────────────────────
    if (variant === "switch") {
      return (
        <label
          htmlFor={checkId}
          className={cn(
            "inline-flex items-center gap-3 cursor-pointer",
            disabled && "cursor-not-allowed opacity-70",
            className,
          )}
        >
          {/* track + thumb */}
          <div className="relative flex-shrink-0">
            <input
              ref={ref}
              type="checkbox"
              id={checkId}
              disabled={disabled}
              checked={checked}
              className="peer sr-only"
              {...props}
            />
            {/* track */}
            <div className={cn(
              "w-9 h-5 rounded-full border transition-all duration-200",
              "border-zinc-200 dark:border-zinc-600 bg-zinc-100 dark:bg-zinc-700",
              "peer-checked:bg-primary peer-checked:border-primary",
              "peer-focus-visible:ring-3 peer-focus-visible:ring-primary/20",
            )} />
            {/* thumb */}
            <div className={cn(
              "pointer-events-none absolute top-0.5 left-0.5",
              "w-4 h-4 rounded-full bg-white shadow-sm",
              "transition-transform duration-200",
              "peer-checked:translate-x-4",
            )} />
          </div>

          {(label || description || helper) && (
            <div className="flex flex-col gap-0.5">
              {label && (
                <span className={cn(
                  "text-base font-medium leading-none",
                  disabled && "text-zinc-500 dark:text-zinc-400",
                )}>
                  {label}
                </span>
              )}
              {description && (
                <span className="text-sm leading-snug">{description}</span>
              )}
              {helper && (
                <span className="text-xs text-zinc-500 dark:text-zinc-400">{helper}</span>
              )}
            </div>
          )}
        </label>
      )
    }

    // ── checkbox variant (default) ─────────────────────────────────
    return (
      <label
        htmlFor={checkId}
        className={cn(
          "inline-flex items-center gap-2.5 cursor-pointer",
          disabled && "cursor-not-allowed opacity-70",
          className,
        )}
      >
        <div className="relative shrink-0 flex items-center justify-center">
          <input
            ref={ref}
            type="checkbox"
            id={checkId}
            disabled={disabled}
            checked={checked}
            className={cn(
              "peer appearance-none w-4.5 h-4.5 rounded border transition-all duration-150 cursor-pointer",
              "border-zinc-300 dark:border-zinc-600 bg-transparent",
              "checked:bg-primary checked:border-primary",
              "focus:outline-none focus-visible:ring-3 hover:border-primary focus-visible:ring-primary/20",
              "disabled:cursor-not-allowed",
            )}
            {...props}
          />
          {/* checkmark */}
          <svg
            className="pointer-events-none absolute w-2.5 h-2.5 text-white opacity-0 peer-checked:opacity-100 transition-opacity duration-150"
            viewBox="0 0 10 8"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M1 4l3 3 5-6" />
          </svg>
        </div>

        {(label || description || helper) && (
          <div className="flex flex-col gap-0.5">
            {label && (
              <span className={cn(
                "font-medium leading-none",
                disabled && "text-zinc-500 dark:text-zinc-400",
              )}>
                {label}
              </span>
            )}
            {description && (
              <span className="text-sm text-zinc-600 dark:text-zinc-400 leading-snug">{description}</span>
            )}
            {helper && (
              <span className="text-xs">{helper}</span>
            )}
          </div>
        )}
      </label>
    )
  }
)
Checkbox.displayName = "Checkbox"