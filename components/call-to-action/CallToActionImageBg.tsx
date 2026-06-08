"use client";

import Image from "next/image";
import clsx from "clsx";
import ButtonHoverText from "@/components/ui/buttons/ButtonHoverText";
import { StarFourIcon } from "@phosphor-icons/react";
import Badge from "@/components/ui/Badge";

type CallToActionImageBgProps = {
  badge?: string;
  title?: string;
  description?: string;
  linkText?: string;
  linkHref?: string;
  className?: string;
};

export default function CallToActionImageBg({
  badge = "Get Started",
  title = "Build something amazing with Assan today",
  description = "Start creating beautiful, fast, and modern websites with our flexible components and ready-to-use layouts. Adipiscing elit eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
  linkText = "Start building",
  linkHref = "#!",
  className,
}: CallToActionImageBgProps) {
  return (
    <section
      className={clsx(
        "relative overflow-hidden text-white",
        className
      )}
    >
      {/* Background Image */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/backgrounds/bg1.jpg"
          alt=""
          fill
          className="object-cover"
          priority
        />
        {/* Optional overlay */}
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-16 lg:py-24">
        <div className="grid md:grid-cols-2 gap-8 items-start">
          
          {/* Left */}
          <div data-animation="fadeInLeft" data-delay="0.15">
            {/* Badge */}
            <Badge className="mb-5 gap-1">
             <StarFourIcon size={14} weight="fill" /> {badge}
            </Badge>

            {/* Title */}
            <h2 className="text-4xl lg:text-5xl font-semibold tracking-tight">
              {title}
            </h2>
          </div>

          {/* Right */}
          <div className="md:pl-20" data-animation="fadeInUp" data-delay="0.30">
            {/* Description */}
            <p className="text-white/90 text-lg leading-relaxed mb-6">
              {description}
            </p>

            {/* Link */}
            <ButtonHoverText
              href={linkHref}
              className="bg-primary text-white hover:bg-primary-deep"
            >
              {linkText}
            </ButtonHoverText>
          </div>

        </div>
      </div>
    </section>
  );
}