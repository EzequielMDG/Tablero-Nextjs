import { forwardRef } from "react"
import { cn } from "@/lib/utils"
type RadioProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> & {
  label?: string
  helper?: string
  description?: string
  price?: string
  validity?: string
  card?: boolean
}

export const Radio = forwardRef<HTMLInputElement, RadioProps>(
  ({ label, helper, description, validity, price, card = false, className, id, disabled, checked, ...props }, ref) => {
    const radioId = id ?? (label ? `radio-${label.toLowerCase().replace(/\s+/g, "-")}` : undefined)

    //card
    if (card) {
      return (
        <label
          htmlFor={radioId}
          className={cn(
            "relative flex items-start justify-between gap-4 rounded-lg px-4 py-4 cursor-pointer",
            "transition-all duration-150",
            checked
              ? "border-primary/10 bg-primary/10 dark:bg-primary/20"
              : "border-zinc-100 dark:border-zinc-800",
            disabled && "cursor-not-allowed opacity-50",
            className,
          )}
        >
          {/* left: label + price + description */}
          <div className="flex flex-col gap-1 min-w-0">
            <div className="mb-1">
              {label && (
                <span className={cn(
                  "text-sm",
                  checked ? "text-primary" : "",
                )}>
                  {label}
                </span>
              )}
            </div>

            <div className="flex items-end gap-1 mb-1">
              {price && (
                <h3 className={cn(
                  "text-2xl leading-none font-semibold",
                  checked ? "text-primary" : "",
                )}>
                  {price}
                </h3>
              )}
              {validity && (
                <span className="text-sm text-zinc-500 dark:text-zinc-400">
                  / {validity}
                </span>
              )}
            </div>
            {description && (
              <p className="text-sm text-zinc-700 dark:text-zinc-400">{description}</p>
            )}
            {helper && (
              <span className="text-xs text-zinc-400">{helper}</span>
            )}
          </div>

          {/* right: radio circle */}
          <div className="relative flex items-center justify-center mt-0.5 flex-shrink-0">
            <input
              ref={ref}
              type="radio"
              id={radioId}
              disabled={disabled}
              checked={checked}
              className={cn(
                "peer appearance-none w-4.5 h-4.5 rounded-full border border-zinc-300 dark:border-zinc-600",
                "transition-[border-color,box-shadow] duration-150 cursor-pointer",
                "checked:border-primary checked:bg-primary",
                "focus:outline-none focus-visible:ring-3 focus-visible:ring-primary/20",
                "disabled:cursor-not-allowed disabled:opacity-60",
                "hover:border-primary",
                checked ? "border-primary" : "border-zinc-300 dark:border-zinc-600",
              )}
              {...props}
            />
            <span className="pointer-events-none absolute w-1.5 h-1.5 rounded-full bg-white opacity-0 peer-checked:opacity-100 transition-opacity duration-150" />
          </div>
        </label>
      )
    }

    //inline layout
    return (
      <label
        htmlFor={radioId}
        className={cn(
          "group flex items-center gap-1.5 cursor-pointer",
          disabled && "cursor-not-allowed opacity-60",
          className,
        )}
      >
        <div className="relative flex items-center justify-center">
          <input
            ref={ref}
            type="radio"
            id={radioId}
            disabled={disabled}
            checked={checked}
            className={cn(
              "peer appearance-none w-4.5 h-4.5 rounded-full border border-zinc-300 dark:border-zinc-600",
              "transition-[border-color,box-shadow] duration-150 cursor-pointer",
              "checked:border-primary checked:bg-primary",
              "focus:outline-none focus-visible:ring-3 focus-visible:ring-primary/20",
              "disabled:cursor-not-allowed disabled:opacity-60",
              "hover:border-primary",
            )}
            {...props}
          />
          <span className="pointer-events-none absolute w-1.5 h-1.5 rounded-full bg-white opacity-0 peer-checked:opacity-100 transition-opacity duration-150" />
        </div>

        {(label || description || helper) && (
          <div className="flex flex-col gap-1">
            {label && (
              <span className={cn(
                "font-normal leading-none",
                disabled && "text-zinc-900 dark:text-white",
              )}>
                {label}
              </span>
            )}
            {description && (
              <span className="text-sm text-zinc-600 dark:text-zinc-400 leading-snug">{description}</span>
            )}
            {helper && (
              <span className="text-sm text-zinc-300 dark:text-zinc-400">{helper}</span>
            )}
          </div>
        )}
      </label>
    )
  }
)
Radio.displayName = "Radio"