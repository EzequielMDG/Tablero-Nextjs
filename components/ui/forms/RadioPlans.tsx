import { cn } from "@/lib/utils"

type RadioPlansProps = {
  label?: string
  helper?: string
  error?: string
  orientation?: "vertical" | "horizontal"
  card?: boolean
  children: React.ReactNode
  className?: string
  price?: string
  validity?: string
}

export function RadioPlans({
  label,
  helper,
  error,
  orientation = "vertical",
  card = false,
  children,
  className,
}: RadioPlansProps) {
  return (
    <fieldset className={cn("flex flex-col", className)}>
      {label && (
        <legend className="text-2xl text-center mb-4 font-semibold">
          {label}
        </legend>
      )}
      <div className={cn(
        "flex",
        card
          ? orientation === "horizontal"
            ? "flex-row gap-3"
            : "flex-col gap-0"
          : orientation === "horizontal"
          ? "flex-row flex-wrap gap-3"
          : "flex-col gap-3",
      )}>
        {children}
      </div>
      {(helper || error) && (
        <p className={cn("text-xs mt-3 leading-snug", error ? "text-red-600" : "text-zinc-500 dark:text-zinc-400")}>
          {error ?? helper}
        </p>
      )}
    </fieldset>
  )
}