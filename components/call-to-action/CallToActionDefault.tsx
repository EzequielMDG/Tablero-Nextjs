"use client";
import clsx from "clsx";
import ButtonHoverText from "../ui/buttons/ButtonHoverText";

type CallToAction1Props = {
  title?: string;
  subtitle?: string;
  buttonText?: string;
  buttonHref?: string;
  className?: string;
};

export default function CallToActionDefault({
  title = "Bring Assan template to life and start building today",
  subtitle = "There are combined alignment methods – when several types of alignment together are used in one composition.",
  buttonText = "Get started today",
  buttonHref = "#!",
  className,
}: CallToAction1Props) {
  return (
    <section
      className={clsx(
        "py-16 lg:py-24 dark:bg-zinc-900",
        className
      )}
    >
      <div className="max-w-3xl mx-auto text-center px-4">
        {/* Title */}
        <h2 data-animation="fadeInUp" data-delay="0.15" className="text-4xl lg:text-5xl font-semibold tracking-tight mb-5">
          {title}
        </h2>

        {/* Subtitle */}
        <p data-animation="fadeInUp" data-delay="0.30" className="text-zinc-600 dark:text-zinc-300 max-w-2xl text-lg mx-auto mb-8">
          {subtitle}
        </p>

        {/* Button */}
        <div data-animation="fadeInUp" data-delay="0.45">
          <ButtonHoverText
            href={buttonHref}
            className="bg-primary text-white hover:bg-primary-deep"
          >
            {buttonText}
          </ButtonHoverText>
        </div>
      </div>
    </section>
  );
}