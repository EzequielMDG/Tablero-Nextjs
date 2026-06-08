"use client"

import { useState } from "react"
import { Radio } from "@/components/ui/forms/Radio"
import { RadioPlans } from "@/components/ui/forms/RadioPlans"
import ButtonHoverText from "../ui/buttons/ButtonHoverText"

const plans = [
  {
    value: "free",
    label: "Free",
    price: "$24",
    validity: "Monthly",
    description: "All the basics for starting a new business",
  },
  {
    value: "pro",
    label: "Pro",
    price: "$175",
    validity: "Monthly",
    description: "Everything you need for a growing business",
  },
  {
    value: "enterprise",
    label: "Enterprise",
    price: "$799",
    validity: "Monthly",
    description: "Advanced features for scaling your business",
  },
]

export default function RadioTypesPlans() {
  const [plan, setPlan] = useState("pro")

  return (
    <>
    <RadioPlans
      label="Pricing plans"
      helper="You can change this at any time from your account settings."
      card
    >
      {plans.map(({ value, label, price, description,validity }) => (
        <Radio
          key={value}
          card
          name="plan"
          value={value}
          label={label}
          price={price}
          validity={validity}
          description={description}
          checked={plan === value}
          onChange={() => setPlan(value)}
        />
      ))}
    </RadioPlans>
    <ButtonHoverText size="large"
        onClick={() => console.log("Starting trial with plan:", plan)}
        className="mt-5 w-full bg-primary hover:bg-primary-deep text-white"
      >
        Start With {plans.find(p => p.value === plan)?.label} Plan
      </ButtonHoverText>
    </>
  )
}