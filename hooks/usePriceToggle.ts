"use client"

import { useEffect } from "react"
import { gsap } from "@/lib/gsap"

export default function usePriceToggle(pathname: string) {
  useEffect(() => {
    const switchInput = document.querySelector(
      '#planSwitch[data-as-toggle="price"]'
    ) as HTMLInputElement | null

    const prices = document.querySelectorAll(
      ".price[data-as-annual][data-as-monthly]"
    )
    if (!switchInput || !prices.length) return
    const timelines: gsap.core.Tween[] = []
    prices.forEach((el) => {
      const element = el as HTMLElement
      element.textContent = switchInput.checked
        ? element.dataset.asAnnual || "0"
        : element.dataset.asMonthly || "0"
    })
    const animatePrice = (el: HTMLElement, newValue: string) => {
      const startValue = parseFloat(el.textContent || "0")
      const targetValue = parseFloat(newValue || "0")
      const obj = { value: startValue }
      const tween = gsap.to(obj, {
        value: targetValue,
        duration: 1,
        ease: "power3.out",
        onUpdate: () => {
          el.textContent = Math.floor(obj.value).toString()
        },
      })

      timelines.push(tween)
    }
    const handleChange = () => {
      prices.forEach((el) => {
        const element = el as HTMLElement

        const newValue = switchInput.checked
          ? element.dataset.asAnnual || "0"
          : element.dataset.asMonthly || "0"

        animatePrice(element, newValue)
      })
    }
    switchInput.addEventListener("change", handleChange)
    return () => {
      switchInput.removeEventListener("change", handleChange)
      timelines.forEach((t) => t.kill())
    }
  }, [pathname])
}