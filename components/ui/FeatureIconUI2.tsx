'use client'

import { CheckIcon, ArrowUpRightIcon } from '@phosphor-icons/react'
import LinkUnderline from './links/LinkUnderline'
import type { Icon } from '@phosphor-icons/react'
type FeatureIconUI2Props = {
  title: string
  description: string
  features: string[]
  href: string,
  icon: Icon,
  delay?: number
}

export default function FeatureIconUI2({
  title,
  description,
  features,
  href,
  icon: Icon,
  delay:delay
}: FeatureIconUI2Props) {
  return (
    <div data-animation="fadeInUp"
  data-delay={delay?.toFixed(2)}>
      <div className='group p-6 rounded-2xl transition-all duration-300 bg-white dark:bg-zinc-800 shadow-xl hover:bg-primary'>
      <div className="flex flex-col gap-4 mb-6">
        <div className="flex-shrink-0 group-hover:animate-gelatine w-16 h-16 rounded-full bg-primary/10 group-hover:bg-white text-primary flex items-center justify-center">
           <Icon size={32} weight="light" />
        </div>

        <div>
          <h3 className="text-xl font-semibold group-hover:text-white">
            {title}
          </h3>
          <p className="dark:text-zinc-300 group-hover:text-white mt-2">
            {description}
          </p>
        </div>
      </div>

      {/* Features List */}
      <ul className="space-y-3 mb-5">
        {features.map((item, index) => (
          <li
            key={index}
            className="flex items-center gap-2 group-hover:text-white"
          >
            <CheckIcon size={16} weight='bold' className="text-primary group-hover:text-white/75" />
            {item}
          </li>
        ))}
      </ul>

      {/* CTA */}
      <LinkUnderline
        href={href}
        className="link-underline group-hover:text-white"
      >
        Learn more
        <ArrowUpRightIcon size={16}/>
      </LinkUnderline>
      </div>
    </div>
  )
}