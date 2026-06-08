// anywhere in your app
"use client"
import Image from "next/image";
import { useState } from "react"
import FormNewsletter, { type NewsletterValues } from "@/components/forms/form-layouts/FormNewsletter"

export default function CallToActionNewsletter() {
  const [loading, setLoading] = useState(false)

  async function handleSubscribe(values: NewsletterValues) {
    setLoading(true)
    try {
      // await yourApi.subscribe(values.email)
      console.log("subscribe →", values)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="bg-gradient-to-tl from-zinc-50 to-transparent dark:from-zinc-950 relative overflow-hidden">
       <div className="pointer-events-none absolute top-1/2 -translate-y-2/3 end-0 w-7/12 opacity-30">
        <Image
          src="/images/backgrounds/bg-blur2.png"
          alt=""
          width={400}
          height={400}
          className="w-full h-auto"
          priority
        />
      </div>
      <div className="max-w-2xl mx-auto px-4 px-4 lg:px-8 py-16 lg:py-24 text-center relative">
        <h2 data-animation="fadeInUp" className="text-4xl lg:text-5xl font-semibold tracking-tight mb-5">Stay in the loop</h2>
      <p data-animation="fadeInUp" data-delay="0.15" className="text-lg text-zinc-700 dark:text-zinc-300 mb-7">
        Get the latest updates delivered straight to your inbox. No spam, ever.
      </p>
      <div data-animation="fadeInUp" data-delay="0.30">
        <FormNewsletter
        onSubmit={handleSubscribe}
        loading={loading}
        buttonLabel="Subscribe"
        successMessage="You're subscribed! Check your inbox for a confirmation."
      />
      </div>
      </div>
    </section>
  )
}