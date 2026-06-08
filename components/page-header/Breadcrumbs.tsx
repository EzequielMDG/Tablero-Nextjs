"use client"
import Link from "next/link"
import { CaretRightIcon } from "@phosphor-icons/react"

type BreadcrumbItem = {
  label: string
  href?: string
}

type BreadcrumbsProps = {
  items: BreadcrumbItem[]
  className?: string
}

export default function Breadcrumbs({
  items,
  className = "",
}: BreadcrumbsProps) {
  return (
    <nav className={`flex items-center justify-center gap-2 text-sm ${className}`}>
      {items.map((item, index) => {
        const isLast = index === items.length - 1

        return (
          <div key={index} className="flex items-center gap-2">
            {item.href && !isLast ? (
              <Link
                href={item.href}
                className="text-current opacity-70 hover:opacity-100 transition"
              >
                {item.label}
              </Link>
            ) : (
              <span className="text-current font-medium">
                {item.label}
              </span>
            )}

            {!isLast && (
              <CaretRightIcon
                size={14}
                weight="bold"
                className="text-current opacity-30"
              />
            )}
          </div>
        )
      })}
    </nav>
  )
}