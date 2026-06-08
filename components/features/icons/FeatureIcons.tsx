"use client"

import Badge from "@/components/ui/Badge"
import FeatureIconUI from "@/components/ui/FeatureIconUI"
import { LightbulbFilamentIcon, FileTsxIcon, LightningIcon, StarFourIcon } from "@phosphor-icons/react"

const features = [
  {
    icon: <LightbulbFilamentIcon weight="light" size={40} />,
    title: "Modern Designs",
    description: "Consectetur elit sed do eiusmod tempor dolore magna aliqua. Ut enim ad minim veniam, quis nostrud laboris nisi ut aliquip commodo consequat.",
    linkText: "Learn More",
    linkHref: "#!",
  },
  {
    icon: <FileTsxIcon size={40} weight="light" />,
    title: "Well Coded",
    description: "Consectetur elit sed do eiusmod tempor dolore magna aliqua. Ut enim ad minim veniam, quis nostrud laboris nisi ut aliquip commodo consequat.",
    linkText: "Learn More",
    linkHref: "#!",
  },
  {
    icon: <LightningIcon size={40} weight="light" />,
    title: "Easy Integration",
    description: "Consectetur elit sed do eiusmod tempor dolore magna aliqua. Ut enim ad minim veniam, quis nostrud laboris nisi ut aliquip commodo consequat.",
    linkText: "Learn More",
    linkHref: "#!",
  },
]

export default function FeatureIcons() {
  return (
    <section className="relative bg-gradient-to-r from-zinc-50 to-transparent dark:from-zinc-900">
      <div className="mx-auto max-w-6xl px-4 lg:px-8 py-16 lg:py-24">
        <div className="max-w-4xl mx-auto text-center mb-12 lg:mb-16">
          <div data-animation="fadeInUp" data-delay="0.15" className="mb-5">
            <Badge className="gap-1">
              <StarFourIcon size={14} weight="fill" /> Welcome to Assan
            </Badge>
          </div>
          <h1 data-text-split className="text-4xl lg:text-5xl tracking-tight font-semibold">
            Reimagine your product with
            forward-thinking solutions
          </h1>
        </div>
        <div className="grid gap-8 lg:grid-cols-3">
          {features.map((feature, i) => (
            <FeatureIconUI key={i} {...feature} delay={i * 0.15} />
          ))}
        </div>

      </div>
    </section>
  )
}