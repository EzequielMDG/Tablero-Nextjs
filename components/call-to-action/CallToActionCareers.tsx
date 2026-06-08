"use client";
import clsx from "clsx";
import ButtonHoverText from "../ui/buttons/ButtonHoverText";
import Badge from "../ui/Badge";

type CallToActionCareersProps = {
  title?: string;
  buttonText?: string;
  buttonHref?: string;
  className?: string;
  label?:string;
};

export default function CallToActionCareers({
  label = "Careers",
  title = "We're always looking for talented freelancers to work with. Get in touch if you think you’d be a good fit!",
  buttonText = "View current openings",
  buttonHref = "#!",
  className,
}: CallToActionCareersProps) {
  return (
    <section
      className={clsx(
        "dark:bg-zinc-900",
        className
      )}
    >
      <div className="max-w-2xl mx-auto text-center px-4 lg:px-8 py-16 lg:py-24">
        <div data-animation="fadeInUp" className="mb-5">
            <Badge variant="warning">
                {label}
                </Badge>
        </div>
        {/* Title */}
        <h2 data-animation="fadeInUp" data-delay="0.15" className="text-3xl lg:text-4xl font-semibold tracking-tight mb-9">
          {title}
        </h2>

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