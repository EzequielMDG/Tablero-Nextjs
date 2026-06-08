"use client"
import { ReactNode } from "react"
import LinkUnderline from "./links/LinkUnderline"
import { ArrowUpRightIcon } from "@phosphor-icons/react"

type FeatureIconUIProps = {
  icon: ReactNode
  title: string
  description: string
   linkText?: string
  linkHref?: string
  delay?: number
}

export default function FeatureIconUI({
  icon,
  title,
  description,
   linkText,
  linkHref,
  delay = 0,    
}: FeatureIconUIProps) {
  return (
    <div data-animation="fadeInUp"
      data-delay={delay}>
      <div className="flex flex-col gap-5 group p-5 lg:p-7 rounded-xl bg-white dark:bg-zinc-900 hover:bg-primary hover:text-white transition-all duraton-300 shadow-xl">
        <div className="shrink-0 text-primary group-hover:text-white">
        <div className="size-14 flex items-center justify-center relative">
           <span className="relative inline-block group-hover:animate-gelatine">
          {icon}
        </span>
        </div>
      </div>
      <div>
        <h3 className="font-semibold text-xl mb-4">
          {title}
        </h3>
        <p className="mt-1 opacity-85">
          {description}
        </p>
        {linkText && linkHref && (
          <div className="mt-4">
            <LinkUnderline
              href={linkHref}
              className="text-current font-medium"
            >
              {linkText} <ArrowUpRightIcon size={16} />
            </LinkUnderline>
          </div>
        )}
      </div>
      </div>
    </div>
  )
}