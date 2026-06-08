"use client"

import { useEffect } from "react"
import { gsap } from "@/lib/gsap"
import { TextPlugin } from "gsap/TextPlugin"

export default function useTypedTextAnimations(pathname: string) {
  useEffect(() => {
    let hasTextPlugin = false
    try {
      gsap.registerPlugin(TextPlugin)
      hasTextPlugin = true
    } catch {
      hasTextPlugin = false
    }

    const elements = document.querySelectorAll("[data-type-text]")
    if (!elements.length) return

    const timelines: gsap.core.Timeline[] = []

    // cursor style injection (only once)
    if (!document.getElementById("typed-cursor-style")) {
      const style = document.createElement("style")
      style.id = "typed-cursor-style"
      style.textContent = `
        @keyframes typed-blink {
          0%,50% { opacity: 1; }
          51%,100% { opacity: 0; }
        }
        .gsap-typed-cursor {
          display:inline-block;
          animation: typed-blink 1s steps(2,start) infinite;
          vertical-align:bottom;
        }
      `
      document.head.appendChild(style)
    }

    elements.forEach((element) => {
      const el = element as HTMLElement

      const raw = el.dataset.typeText || "[]"
      let words: string[]

      try {
        words = JSON.parse(raw)
      } catch {
        words = raw
          .replace(/^[\[\]\s]+|[\[\]\s]+$/g, "")
          .split(",")
          .map((w) => w.trim().replace(/^['"]|['"]$/g, ""))
      }

      if (!Array.isArray(words) || !words.length) return

      const mode = (el.dataset.typeMode || "typed").toLowerCase()

      el.innerHTML = ""

      const textSpan = document.createElement("span")
      textSpan.className = "gsap-typed-text"
      textSpan.style.whiteSpace = "nowrap"

      const cursorSpan = document.createElement("span")
      cursorSpan.className = "gsap-typed-cursor"
      cursorSpan.textContent = el.dataset.typeCursor || "|"

      el.appendChild(textSpan)
      el.appendChild(cursorSpan)

      const hold = parseFloat(el.dataset.typeHold || "1.6")
      const repeatDelay = parseFloat(el.dataset.typeDelay || "0.5")

      const tl = gsap.timeline({
        repeat: -1,
        repeatDelay,
      })

      timelines.push(tl)

      if (mode === "fade") {
        textSpan.textContent = words[0]

        words.forEach((word) => {
          tl.to(textSpan, {
            duration: 0.6,
            opacity: 0,
            ease: "power2.inOut",
            onComplete: () => {
              textSpan.textContent = word
            },
          })

          tl.to(textSpan, { duration: 0.6, opacity: 1 })
          tl.to({}, { duration: hold })
        })
      } else {
        words.forEach((word) => {
          if (hasTextPlugin) {
            tl.to(textSpan, {
              duration: Math.max(0.4, word.length * 0.08),
              text: word,
              ease: "none",
            })
          } else {
            const obj = { i: 0 }

            tl.to(obj, {
              i: word.length,
              duration: Math.max(0.4, word.length * 0.08),
              ease: "none",
              onUpdate: () => {
                textSpan.textContent = word.slice(0, Math.round(obj.i))
              },
            })
          }

          tl.to({}, { duration: hold })

          if (hasTextPlugin) {
            tl.to(textSpan, {
              duration: Math.max(0.25, word.length * 0.05),
              text: "",
              ease: "none",
            })
          } else {
            const obj2 = { i: word.length }

            tl.to(obj2, {
              i: 0,
              duration: Math.max(0.25, word.length * 0.05),
              ease: "none",
              onUpdate: () => {
                textSpan.textContent = word.slice(0, Math.round(obj2.i))
              },
            })
          }
        })
      }
    })

    return () => {
      timelines.forEach((tl) => tl.kill())
    }

  }, [pathname])
}