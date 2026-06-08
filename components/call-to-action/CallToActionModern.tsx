"use client";

import clsx from "clsx";
import ButtonHoverText from "../ui/buttons/ButtonHoverText";
import Image from "next/image";
import Badge from "@/components/ui/Badge";
import { StarFourIcon } from "@phosphor-icons/react";

type CallToActionModernProps = {
  title?: string;
  subtitle?: string;
  buttonText?: string;
  className?: string;
};

export default function CallToActionModern({
  title = "Build something amazing with Assan today",
  subtitle = "Start creating beautiful, fast, and modern websites with our flexible components and ready-to-use layouts elit eiusmod tempor",
  buttonText = "Get Started",
  className,
}: CallToActionModernProps) {
  return (
    <section
      className={clsx(
        "bg-primary-deep text-white relative overflow-hidden",
        className
      )}
    >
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
      <div className="max-w-7xl mx-auto text-center py-16 lg:py-24 px-4 lg:px-8 relative">
        <div className="max-w-2xl mx-auto">
          <div className="mb-5 lg:mb-7" data-animation="fadeInUp" data-delay="0.15">
            <Badge className="gap-1" variant="light">
             <StarFourIcon size={14} weight="fill" /> Let&apos;s work together
            </Badge>
          </div>
        {/* Title */}
        <h2 data-animation="fadeInUp" data-delay="0.15" className="text-4xl lg:text-5xl font-semibold mb-5">
          {title}
        </h2>
        {/* Subtitle */}
        <p data-animation="fadeInUp" data-delay="0.30" className="max-w-xl text-lg text-white/90 mx-auto mb-8">
          {subtitle}
        </p>
        {/* Action */}
        <div data-animation="fadeInUp" data-delay="0.45">
        <ButtonHoverText href="/" size="large"
            className="shrink-0 bg-white text-zinc-900 hover:bg-white/90"
          >
            {buttonText}
          </ButtonHoverText>

        </div>
      </div>
      </div>
    </section>
  );
}