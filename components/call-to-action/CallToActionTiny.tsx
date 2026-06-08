"use client";
import clsx from "clsx";
import ButtonHoverText from "../ui/buttons/ButtonHoverText";

type CallToActionTinyProps = {
  title?: string;
  linkText?: string;
  linkHref?: string;
  className?: string;
};

export default function CallToActionTiny({
  title = "Ready to get started?",
  linkText = "Let's work together",
  linkHref = "#!",
  className,
}: CallToActionTinyProps) {
  return (
    <section className={clsx("py-12 lg:py-16 bg-gradient-to-tl from-primary-deep to-primary overflow-hidden", className)}>
      <div
        className="
          flex flex-col md:flex-row
          items-center justify-center
          gap-4 md:gap-9 lg:gap-12
          text-center md:text-left
        "
      >
        {/* Title */}
        <h3 data-animation="fadeInLeft" data-delay="0.15" className="text-3xl lg:text-5xl text-white tracking-tight font-semibold">
          {title}
        </h3>

        {/* Link */}
        <div data-animation="fadeInRight" data-delay="0.30">
          <ButtonHoverText
          href={linkHref}
          className="bg-white text-zinc-900 hover:text-primary"
        >
          {linkText}
        </ButtonHoverText>
        </div>
      </div>
    </section>
  );
}