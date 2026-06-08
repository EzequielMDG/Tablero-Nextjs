"use client"

import ReactSelect, {
  Props as ReactSelectProps,
  StylesConfig,
  ClassNamesConfig,
  GroupBase,
} from "react-select"
import { cn } from "@/lib/utils"
import { SelectOption } from "./Select"

type MultiSelectProps = Omit<
  ReactSelectProps<SelectOption, true, GroupBase<SelectOption>>,
  "isMulti" | "classNames"
> & {
  label?: string;
  helper?: string;
  error?: string;
};

export function MultiSelect({ label, helper, error, id, inputId, ...props }: MultiSelectProps) {
  const fieldId = inputId ?? id ?? (label ? `select-${label.toLowerCase().replace(/\s+/g, "-")}` : undefined)

  const classNames: ClassNamesConfig<SelectOption, true, GroupBase<SelectOption>> = {
    control: ({ isFocused, isDisabled }) =>
      cn(
        "py-2 px-4 text-base rounded-lg rounded-lg border bg-transparent text-base/6 transition-all duration-150 cursor-pointer flex items-center",
        isDisabled && "cursor-not-allowed opacity-60",
        error
          ? "border-red-500"
          : isFocused
          ? "border-primary ring-3 ring-primary/15"
          : "border-zinc-300 dark:border-zinc-600 hover:border-zinc-400 dark:hover:border-zinc-500",
      ),
    valueContainer: () => "gap-2 px-2 flex-wrap flex items-center flex-grow py-2",
    placeholder: () => "h-full flex items-center h-full text-zinc-500 dark:text-zinc-400 text-base/6",
    input: () => "text-base/6",
    indicatorsContainer: () => "gap-0 self-start flex items-center",
    indicatorSeparator: () => "hidden",
    dropdownIndicator: () => "p-1 transition-colors",
    clearIndicator: () => "hover:text-red-500 p-1 transition-colors",
    menu: () =>
      "mt-1 absolute rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 w-full shadow-xl z-50",
    menuList: () => "py-1",
    option: ({ isFocused, isSelected }) =>
      cn(
        "px-3 py-2 cursor-pointer transition-colors duration-100",
        isSelected && !isFocused && "text-primary bg-transparent",
        isFocused && "bg-zinc-50 dark:bg-zinc-800 text-primary",
        !isFocused && !isSelected && "",
      ),
    noOptionsMessage: () => "px-3 py-2 text-sm",
    multiValue: () => "rounded bg-zinc-100 dark:bg-zinc-800 flex items-center text-xs",
    multiValueLabel: () => "px-2 py-0.5 text-xs",
    multiValueRemove: () => "px-1 hover:bg-red-100 dark:hover:bg-red-900/30 hover:text-red-600 rounded-r transition-colors",
    group: () => "py-1",
    groupHeading: () => "px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wide",
  }

  const styles: StylesConfig<SelectOption, true, GroupBase<SelectOption>> = {
    control: () => ({}), valueContainer: () => ({}), input: () => ({}),
    placeholder: () => ({}), indicatorsContainer: () => ({}),
    indicatorSeparator: () => ({}), dropdownIndicator: () => ({}),
    clearIndicator: () => ({}), menu: () => ({}), menuList: () => ({}),
    option: () => ({}), noOptionsMessage: () => ({}), multiValue: () => ({}),
    multiValueLabel: () => ({}), multiValueRemove: () => ({}),
    group: () => ({}), groupHeading: () => ({}),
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
        isMulti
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