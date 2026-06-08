'use client'

import Badge from '@/components/ui/Badge'
import {
  ShieldCheckIcon,
  LightbulbIcon,
  UsersIcon,
} from '@phosphor-icons/react'

const content = {
  subtitle: 'Our Values',
  title: 'What drives everything we do',
}

const values = [
  {
    title: 'Integrity & Trust',
    description:
      'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
    icon: ShieldCheckIcon,
  },
  {
    title: 'Innovation First',
    description:
      'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
    icon: LightbulbIcon,
  },
  {
    title: 'Collaboration',
    description:
      'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
    icon: UsersIcon,
  },
]

export default function FeatureIconValues() {
  return (
    <section className="relative">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-16 lg:py-24">
        
        {/* Header */}
        <div className="max-w-2xl mb-12 lg:mb-16" data-animation="fadeInLeft" data-delay="0.15">
          <Badge className="mb-5">
            {content.subtitle}
          </Badge>

          <h2 className="text-4xl lg:text-5xl font-semibold tracking-tight">
            {content.title}
          </h2>
        </div>

        {/* Values */}
        <div className="grid lg:grid-cols-3 gap-16">
          {values.map((item, index) => {
            const Icon = item.icon

            return (
              <div
                key={index}
                className="group/card"
              data-animation="fadeInUp"
  data-delay={((index + 1) * 0.15).toFixed(2)}>
                {/* Icon */}
                <div className="text-primary mb-5">
                  <Icon size={36} weight="light" />
                </div>

                {/* Title */}
                <h3 className="text-xl lg:text-2xl font-semibold mb-3">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="dark:text-zinc-300 leading-relaxed">
                  {item.description}
                </p>
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}