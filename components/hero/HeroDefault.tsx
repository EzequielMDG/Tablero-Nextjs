"use client";

import Image from "next/image";
import Badge from "../ui/Badge";
import ButtonHoverText from "../ui/buttons/ButtonHoverText";

export default function HeroDefault() {
  return (
    <section className="relative pt-8 overflow-hidden">
       <div className="absolute -end-24 -top-24 transform size-96 rounded-full bg-primary/30 blur-3xl"></div>
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-16 lg:py-24 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12">
          
          {/* Left Content */}
          <div className="lg:pe-6" data-animation="fadeInLeft">
            <Badge className="mb-5">
              Business Solutions
            </Badge>

            <h1 className="text-5xl lg:text-6xl font-extrabold tracking-tight mb-6">
              Build modern websites that grow your business
            </h1>

            <p className="text-lg text-zinc-700 dark:text-zinc-400 mb-10 max-w-md">
               Duis aute irure dolor in voluptate velit esse cillum dolore eu fugiat nulla pariatur
                        excepteur sint occaecat cupidatat non proident
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-7">
              <ButtonHoverText href="/" size="large" className="bg-primary text-white hover:bg-primary-deep">
                Get Started
              </ButtonHoverText>

              <ButtonHoverText href="/" size="large" className="border hover:border-primary text-zinc-900 hover:text-primary dark:text-white">
                Learn More
              </ButtonHoverText>
            </div>
            <p className="text-sm text-zinc-400 italic">No credit card required</p>
          </div>

          {/* Right Image */}
          <div data-animation="fadeInUp" data-delay="0.15" className="relative w-full h-[420px] lg:h-[520px] rounded-2xl overflow-hidden">
            <Image
              src="/images/960x900/4.jpg"
              alt="Hero Image"
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 640px"
              className="object-cover"
              priority
            />

          </div>

        </div>
      </div>
    </section>
  );
}