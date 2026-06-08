// components/ui/forms/Select.tsx
"use client"

import ReactSelect, {
  Props as ReactSelectProps,
  StylesConfig,
  ClassNamesConfig,
  GroupBase,OptionsOrGroups 
} from "react-select"
import { cn } from "@/lib/utils"

export type SelectOption = {
  value: string
  label: string
}

type SelectProps = Omit<ReactSelectProps<SelectOption, false, GroupBase<SelectOption>>, "classNames"> & {
  label?: string
  helper?: string
  error?: string
  options?: OptionsOrGroups<SelectOption, GroupBase<SelectOption>>
}

export function Select({ label, helper, error, id, inputId, ...props }: SelectProps) {
  const fieldId = inputId ?? id ?? (label ? `select-${label.toLowerCase().replace(/\s+/g, "-")}` : undefined)

  const classNames: ClassNamesConfig<SelectOption, false, GroupBase<SelectOption>> = {
    control: ({ isFocused, isDisabled }) =>
      cn(
        "py-2 px-4 rounded-lg border bg-background text-base/6 transition-[border-color,box-shadow] duration-150 cursor-pointer flex items-center",
        isDisabled && "cursor-not-allowed opacity-50 bg-muted/40",
        error
          ? "border-red-500"
          : isFocused
          ? "border-primary ring-3 ring-primary/15"
          : "border-zinc-300 dark:border-zinc-600 hover:border-zinc-400 dark:hover:border-zinc-500",
      ),
    valueContainer: () => "gap-1 flex flex-grow items-center h-full px-1",
    placeholder: () => "h-full flex items-center h-full text-zinc-500 dark:text-zinc-400 text-base/6",
    singleValue: () => "text-base/6",
    input: () => "text-sm",
    indicatorsContainer: () => "gap-0 flex items-center",
    indicatorSeparator: () => "hidden",
    dropdownIndicator: () => " p-1 transition-colors",
    clearIndicator: () => "hover:text-red-500 p-1 transition-colors",
    menu: () =>
      "mt-1 absolute rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 w-full shadow-xl z-50",
    menuList: () => "py-1",
    option: ({ isFocused, isSelected }) =>
      cn(
        "px-4 py-3 cursor-pointer transition-colors duration-100",
        isSelected && !isFocused && "text-primary bg-transparent",
        isFocused && "bg-zinc-50 dark:bg-zinc-800 text-primary",
        !isFocused && !isSelected && "",
      ),
    noOptionsMessage: () => "px-3 py-2 text-sm",
    loadingMessage: () => "px-3 py-2 text-sm",
    multiValue: () => "rounded bg-zinc-100 dark:bg-zinc-800 text-xs",
    multiValueLabel: () => "px-2 py-0.5",
    multiValueRemove: () => "px-1 hover:bg-red-100 dark:hover:bg-red-900/30 hover:text-red-600 rounded-r transition-colors",
    group: () => "py-1",
    groupHeading: () => "px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wide",
  }
  const styles: StylesConfig<SelectOption, false, GroupBase<SelectOption>> = {
    control: () => ({}),
    valueContainer: () => ({}),
    input: () => ({}),
    placeholder: () => ({}),
    singleValue: () => ({}),
    indicatorsContainer: () => ({}),
    indicatorSeparator: () => ({}),
    dropdownIndicator: () => ({}),
    clearIndicator: () => ({}),
    menu: () => ({}),
    menuList: () => ({}),
    option: () => ({}),
    noOptionsMessage: () => ({}),
    loadingMessage: () => ({}),
    multiValue: () => ({}),
    multiValueLabel: () => ({}),
    multiValueRemove: () => ({}),
    group: () => ({}),
    groupHeading: () => ({}),
  }

  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label htmlFor={fieldId} className="text-sm text-zinc-700 dark:text-zinc-300 block mb-1">
          {label}
        </label>
      )}

      <ReactSelect
        inputId={fieldId}
        instanceId={fieldId}
        unstyled
        classNames={classNames}
        styles={styles}
        {...props}
      />

      {(helper || error) && (
        <p className={cn("text-xs", error ? "text-red-600" : "text-zinc-500 dark:text-zinc-400")}>
          {error ?? helper}
        </p>
      )}
    </div>
  )
}