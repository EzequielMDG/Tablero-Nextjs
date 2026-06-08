"use client"

import { usePathname } from "next/navigation"

import useScrollAnimations from "@/hooks/useScrollAnimations"
import useSplitTextAnimations from "@/hooks/useSplitTextAnimations"
import useCountUpAnimations from "@/hooks/useCountUpAnimations"
import useTypedTextAnimations from "@/hooks/useTypedTextAnimations"
import usePriceToggle from "@/hooks/usePriceToggle"

export default function GSAPProvider({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()

  useScrollAnimations(pathname)
  useSplitTextAnimations(pathname)
  useCountUpAnimations(pathname)
  useTypedTextAnimations(pathname)
  usePriceToggle(pathname)

  return <>{children}</>
}