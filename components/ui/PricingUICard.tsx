"use client"

import { CheckCircleIcon, XCircleIcon } from "@phosphor-icons/react"
import ButtonHoverText from "./buttons/ButtonHoverText"
import Badge from "./Badge"
import { cn } from "@/lib/utils"

type Feature = {
  label: string
  available: boolean
}

type Props = {
  name: string
  description?:string
  monthly: number
  annual: number
  features: Feature[]
  highlight?: boolean
  yearly: boolean
  popular?: boolean
}

export default function PricingUICard({
  name,
  monthly,
  annual,
  features,
  highlight,
  yearly,popular,description
}: Props) {
  return (
    <div
      className={cn(
        "relative rounded-2xl p-6 flex flex-col",
        highlight
          ? "border-primary bg-zinc-100 dark:bg-zinc-900"
          : "bg-white dark:bg-zinc-950"
      )}
      data-animation="fadeInUp"
    >
      {popular && (
    <Badge className="absolute top-4 right-4">
      Popular
    </Badge>
  )}
      {/* Plan Name */}
      <h3 className="text-lg font-semibold mb-4">{name}</h3>

      {/* Price */}
      <div className="mb-3 flex items-end gap-1">
        $<span className="text-4xl lg:text-5xl font-semibold price"
          data-as-monthly={monthly}
          data-as-annual={annual}
        >
          {monthly}
        </span>
       </div>
        <span className="text-xs uppercase text-zinc-600 dark:text-zinc-400 block mb-5">{yearly ? "Billing Annually" : "Billing Monthly"}</span>
      <p className="text-zinc-600 dark:text-zinc-300 mb-5">{description}</p>
      {/* Features */}
      <ul className="space-y-4 mb-8 flex-1">
        {features.map((feature, i) => (
          <li
            key={i}
            className={cn(
              "flex items-center gap-2",
              !feature.available && "opacity-50"
            )}
          >
            {feature.available ? (
              <CheckCircleIcon size={20} weight="fill" className="text-current opacity-75" />
            ) : (
              <XCircleIcon size={20}  weight="fill"/>
            )}
            {feature.label}
          </li>
        ))}
      </ul>

      {/* CTA */}
      <ButtonHoverText className="mt-auto bg-primary text-white w-full" data-as-cta>
        Choose {name}
      </ButtonHoverText>
    </div>
  )
}