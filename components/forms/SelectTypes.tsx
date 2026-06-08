// SelectTypes.tsx
"use client"

import { useState } from "react"
import { Select, SelectOption } from "@/components/ui/forms/Select"
import { MultiSelect } from "@/components/ui/forms/MultiSelect"
import type { GroupBase } from "react-select"
const COUNTRIES: SelectOption[] = [
  { value: "us", label: "United States" },
  { value: "uk", label: "United Kingdom" },
  { value: "ca", label: "Canada" },
  { value: "au", label: "Australia" },
  { value: "in", label: "India" },
  { value: "de", label: "Germany" },
  { value: "fr", label: "France" },
  { value: "jp", label: "Japan" },
]

const ROLES: SelectOption[] = [
  { value: "admin",   label: "Admin" },
  { value: "editor",  label: "Editor" },
  { value: "viewer",  label: "Viewer" },
  { value: "billing", label: "Billing" },
]

const TECH_STACK: SelectOption[] = [
  { value: "react",      label: "React" },
  { value: "nextjs",     label: "Next.js" },
  { value: "typescript", label: "TypeScript" },
  { value: "tailwind",   label: "Tailwind CSS" },
  { value: "prisma",     label: "Prisma" },
  { value: "trpc",       label: "tRPC" },
  { value: "postgres",   label: "PostgreSQL" },
  { value: "redis",      label: "Redis" },
]

const GROUPED: GroupBase<SelectOption>[] = [
  {
    label: "Frontend",
    options: [
      { value: "react",  label: "React" },
      { value: "vue",    label: "Vue" },
      { value: "svelte", label: "Svelte" },
    ],
  },
  {
    label: "Backend",
    options: [
      { value: "node",   label: "Node.js" },
      { value: "django", label: "Django" },
      { value: "rails",  label: "Rails" },
    ],
  },
  {
    label: "Database",
    options: [
      { value: "postgres", label: "PostgreSQL" },
      { value: "mysql",    label: "MySQL" },
      { value: "mongo",    label: "MongoDB" },
    ],
  },
]

export default function SelectTypes() {
  const [country, setCountry]   = useState<SelectOption | null>(null)
  const [role, setRole]         = useState<SelectOption | null>(ROLES[0])
  const [stack, setStack]       = useState<readonly SelectOption[]>([])
  const [framework, setFramework] = useState<SelectOption | null>(null)
const [errorRole, setErrorRole] = useState<SelectOption | null>(null)
  return (
    <section className="relative bg-zinc-50 dark:bg-zinc-900">
        <div className="flex flex-col gap-10 max-w-5xl mx-auto px-4 lg:px-8 py-16 lg:py-24">
          <h5 className="text-xl font-semibold mb-4">React select</h5>
      {/* 1 — basic, no default */}
      <div className="flex flex-col gap-3">
        <p className="text-zinc-600 dark:text-zinc-300 mb-1">Basic — no default</p>
        <Select id="countries"
          label="Country"
          placeholder="Select a country..."
          options={COUNTRIES}
          value={country}
          onChange={(opt) => setCountry(opt)}
          helper="We use this to set your timezone."
        />
      </div>

      {/* 2 — with default value */}
      <div className="flex flex-col gap-3">
        <p className="text-zinc-600 dark:text-zinc-300 mb-1">With default value</p>
        <Select id="roles"
          label="Role"
          options={ROLES}
          value={role}
          onChange={(opt) => setRole(opt)}
        />
      </div>

      {/* 3 — clearable */}
      <div className="flex flex-col gap-3">
        <p className="text-zinc-600 dark:text-zinc-300 mb-1">Clearable</p>
        <Select id="clearable"
          label="Country"
          placeholder="Select a country..."
          options={COUNTRIES}
          value={country}
          onChange={(opt) => setCountry(opt)}
          isClearable
        />
      </div>

      {/* 4 — searchable (default in react-select) */}
      <div className="flex flex-col gap-3">
        <p className="text-zinc-600 dark:text-zinc-300 mb-1">Searchable</p>
        <Select id="searchable"
          label="Country"
          placeholder="Type to search..."
          options={COUNTRIES}
          value={country}
          onChange={(opt) => setCountry(opt)}
          isSearchable
          isClearable
        />
      </div>

      {/* 5 — error state */}
      <div className="flex flex-col gap-3">
        <p className="text-zinc-600 dark:text-zinc-300 mb-1">Error state</p>
        <Select id="error"
          label="Role"
          placeholder="Select a role..."
          options={ROLES}
          value={errorRole}
          onChange={(opt) => setErrorRole(opt)}
          error={errorRole ? undefined : "Please select a role to continue."}
        />
      </div>

      {/* 6 — disabled */}
      <div className="flex flex-col gap-3">
        <p className="text-zinc-600 dark:text-zinc-300 mb-1">Disabled</p>
        <Select id="disabled"
          label="Country"
          options={COUNTRIES}
          value={{ value: "us", label: "United States" }}
          onChange={() => {}}
          isDisabled
        />
      </div>

      {/* 7 — grouped options */}
      <div className="flex flex-col gap-3">
        <p className="text-zinc-600 dark:text-zinc-300 mb-1">Grouped options</p>
        <Select id="grouped"
          label="Framework"
          placeholder="Choose a framework..."
          options={GROUPED as never}
          value={framework}
          onChange={(opt) => setFramework(opt)}
          isClearable
        />
      </div>

      {/* 8 — multi select */}
      <div className="flex flex-col gap-3">
        <p className="text-zinc-600 dark:text-zinc-300 mb-1">Multi-select</p>
        <MultiSelect id="multi"
          label="Tech stack"
          placeholder="Pick your stack..."
          options={TECH_STACK}
          value={stack}
          onChange={(opts) => setStack(opts)}
          isClearable
          helper="Select all that apply."
        />
      </div>
    </div>
    </section>
  )
}