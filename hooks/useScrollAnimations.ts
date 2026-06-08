"use client"

import { useEffect } from "react"
import { gsap } from "@/lib/gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { animations, AnimationType } from "@/lib/gsap/animations"

export default function useScrollAnimations(pathname: string) {
  useEffect(() => {
    // kill old triggers
    ScrollTrigger.getAll().forEach((t) => t.kill())

    const elements = document.querySelectorAll("[data-animation]")

    elements.forEach((element) => {
      const animationType = element.getAttribute("data-animation") as AnimationType | null
      const delay = parseFloat(element.getAttribute("data-delay") || "0")
      const duration = parseFloat(element.getAttribute("data-duration") || "0.7")

      if (!animationType) return

      const { from, to } = animations[animationType]

      gsap.fromTo(element, from, {
        ...to,
        duration,
        delay,
        ease: "power3.out",
        scrollTrigger: {
          trigger: element,
          once: true,
          start: "top 85%",
        },
      })
    })

    ScrollTrigger.refresh()

  }, [pathname])
}