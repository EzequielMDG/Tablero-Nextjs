"use client"

import { useState } from "react"
import PricingUICard from "@/components/ui/PricingUICard"
import { Checkbox } from "@/components/ui/forms/Checkbox"

export default function PricingDefault() {
  const [yearly, setYearly] = useState(false)

  const plans = [
    {
      name: "Basic",
      description:"Perfect for individuals who want to create a simple website.",
      monthly: 9,
      annual: 79,
      features: [
        { label: "1 Website", available: true },
        { label: "Basic Support", available: true },
        { label: "Analytics", available: false },
        { label: "Custom Domain", available: false },
      ],
    },
    {
      name: "Team",
      description:"Ideal for small teams that need more features and support.",
      monthly: 19,
      annual: 179,
      features: [
        { label: "5 Websites", available: true },
        { label: "Priority Support", available: true },
        { label: "Analytics", available: true },
        { label: "Custom Domain", available: false },
      ],
    },
    {
      name: "Enterprise",
      description:"Best for large businesses that need advanced features and dedicated support.",
      monthly: 49,
      annual: 399,
      features: [
        { label: "Unlimited Websites", available: true },
        { label: "24/7 Support", available: true },
        { label: "Advanced Analytics", available: true },
        { label: "Custom Domain", available: true },
      ],
    },
  ]

  return (
    <>
     {/* Toggle */}
        <div className="flex justify-center mb-10">
          <div>
            {/* Your Checkbox UI */}
            <Checkbox id="planSwitch" data-as-toggle="price"
              className="gap-5"
              variant="switch"
              label={yearly ? "Annual billing" : "Monthly billing"}
              checked={yearly}
              onChange={() => setYearly((v) => !v)}
            />
          </div>
        </div>

        {/* Pricing Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {plans.map((plan, i) => (
            <PricingUICard
              key={plan.name}
              {...plan}
              yearly={yearly}
              highlight={i === 1}
              popular={i === 1} 
            />
          ))}
        </div>
    </>
  )
}