"use client"

import { useEffect } from "react"
import { gsap } from "@/lib/gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

export default function useCountUpAnimations(pathname: string) {
  useEffect(() => {
    const elements = document.querySelectorAll("[data-countup]")
    if (!elements.length) return

    const triggers: ScrollTrigger[] = []

    elements.forEach((element) => {
      const el = element as HTMLElement

      const target = parseFloat(el.dataset.countup || "0")
      const duration = parseFloat(el.dataset.duration || "5")

      const prefix = el.dataset.prefix || ""
      const suffix = el.dataset.suffix || ""

      const obj = { value: 0 }

      const tween = gsap.to(obj, {
        value: target,
        duration,
        ease: "expo.out",
  snap: { value: 1 },
        scrollTrigger: {
          trigger: el,
          once: true,
          start: "top 85%",
        },
        onUpdate: () => {
          el.textContent = prefix + Math.floor(obj.value) + suffix
        },
      })

      if (tween.scrollTrigger) {
        triggers.push(tween.scrollTrigger)
      }
    })

    ScrollTrigger.refresh()

    return () => {
      triggers.forEach((t) => t.kill())
    }
  }, [pathname])
}