"use client";

import Image from "next/image";
import ZendeskLogo from "@/components/brands/Zendesk";

interface Stat {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
}

interface TestimonialWithStatsProps {
  quote?: string;
  authorName?: string;
  authorRole?: string;
  imageSrc?: string;
  imageAlt?: string;
  stats?: Stat[];
}

const defaultStats: Stat[] = [
  { value: 28, suffix: "%", label: "Sales growth" },
  { value: 190, suffix: "%", label: "Increase daily visitors" },
];


export default function TestimonialWithStats({
  quote = "Loved working with the beautiful theme. Everything clean and professional, also very helpful throughout the customisation. Looking forward to buy more license of Assan again in the future.",
  authorName = "Krish Kendall",
  authorRole = "Co-founder of Zillow",
  imageSrc = "/images/960x900/3.jpg",
  imageAlt = "Testimonial image",
  stats = defaultStats,
}: TestimonialWithStatsProps) {
  return (
    <section className="relative">
      {/* Background */}
      <div className="absolute start-0 top-0 w-full lg:w-4/5 h-full bg-gradient-to-l from-primary/10 to-white dark:from-zinc-800 dark:to-black rounded-e-2xl" />

      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-16 lg:py-24 relative z-10">
        <div className="flex flex-wrap -mx-4 lg:me-0 items-center justify-between">
          {/* Image — right side on lg */}
          <div className="lg:w-6/12 lg:order-last mb-9 lg:mb-0 w-full px-4">
            <Image
              src={imageSrc}
              alt={imageAlt}
              width={960}
              height={900}
              className="max-w-full rounded-3xl ms-3 relative"
              priority
            />
          </div>

          {/* Quote + stats — left side on lg */}
          <div className="lg:order-1 lg:w-5/12 lg:ms-auto w-full px-4">
            <blockquote className="relative z-10">
              {/* Brand logo */}
              <div className="w-24 mb-5 text-indigo-500">
                <ZendeskLogo />
              </div>

              <p className="mb-7 text-2xl lg:text-3xl font-medium relative lg:-me-36">
                {quote}
              </p>

              <div className="mb-4">
                <h6 className="text-xl text-primary font-semibold inline-block mb-1">
                  {authorName}
                </h6>
                <p className="text-zinc-500 dark:text-zinc-400 block">{authorRole}</p>
              </div>
            </blockquote>

            {/* Stats */}
            <div className="flex flex-wrap -mx-3 pt-7">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="w-6/12 px-3"
                >
                  <h3
                    className="text-3xl lg:text-4xl font-semibold text-zinc-900 dark:text-white"
                    data-countup={stat.value}
                    {...(stat.prefix && { "data-prefix": stat.prefix })}
                    {...(stat.suffix && { "data-suffix": stat.suffix })}
                  >
                    {/* countup injects here */}
                  </h3>
                  <span className="text-zinc-500 dark:text-zinc-300">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}