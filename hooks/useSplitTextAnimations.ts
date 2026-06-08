"use client"

import { useEffect } from "react"
import { gsap, SplitText } from "@/lib/gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

export default function useSplitTextAnimations(pathname: string) {
  useEffect(() => {
    const elements = document.querySelectorAll("[data-text-split]")

    if (!elements.length) return

    const splits: SplitText[] = []

    elements.forEach((element) => {
      const el = element as HTMLElement

      const delay = parseFloat(el.dataset.splitDelay || "0")
      const duration = parseFloat(el.dataset.splitDuration || "0.8")

      const split = new SplitText(el, {
        type: "lines,words,chars",
        linesClass: "split-line",
      })

      splits.push(split)

      gsap.set(el, { perspective: 400 })

      gsap.set(split.chars, {
        opacity: 0,
        x: 50,
      })

      gsap.to(split.chars, {
        x: 0,
        opacity: 1,
        duration: duration,
        delay: delay,
        ease: "back.out(1.5)",
        stagger: 0.015,
        scrollTrigger: {
          trigger: el,
          once: true,
          start: "top 80%",
        },
      })
    })

    ScrollTrigger.refresh()

    return () => {
      // revert split text when leaving page
      splits.forEach((split) => split.revert())

      // kill related triggers
      ScrollTrigger.getAll().forEach((t) => t.kill())
    }

  }, [pathname])
}