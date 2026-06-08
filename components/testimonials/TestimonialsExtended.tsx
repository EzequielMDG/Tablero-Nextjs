"use client";

import Image from "next/image";
import { ReactNode } from "react";
import Badge from "../ui/Badge";

interface Testimonial {
  stat: string;
  label: string;
  content: ReactNode;
  name: string;
  role: string;
  avatar: string;
}

const testimonials: Testimonial[] = [
  {
    stat: "$775k",
    label: "Generated profits",
    content: (
      <>
        Our partnership has been a{" "}
        <span className="text-primary font-semibold">game changer</span>. The
        platform helped us unlock new revenue streams and optimize operations at
        scale across multiple regions.
      </>
    ),
    name: "David Anderson",
    role: "VP of Engineering, Fintech Corp",
    avatar: "/images/avatar/1.jpg",
  },
  {
    stat: "30k",
    label: "Converted users",
    content: (
      <>
        We experienced a massive boost in{" "}
        <span className="text-primary font-semibold">user conversions</span>{" "}
        within just a few months. The experience and performance exceeded our
        expectations.
      </>
    ),
    name: "Emma Wilson",
    role: "Product Manager, SaaSly",
    avatar: "/images/avatar/2.jpg",
  },
  {
    stat: "85%",
    label: "Sales increase",
    content: (
      <>
        The results were outstanding, an{" "}
        <span className="text-primary font-semibold">85% increase in sales</span>{" "}
        after implementing their solutions. Highly reliable and scalable.
      </>
    ),
    name: "James Carter",
    role: "Marketing Lead, GrowthX",
    avatar: "/images/avatar/3.jpg",
  },
];

export default function TestimonialsExtended() {
  return (
    <section className="relative">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-16 lg:py-24">
        <div className="mb-9 lg:mb-12 max-w-3xl mx-auto text-center" data-animation="fadeInUp">
            <Badge className="mb-5">
                What our clients say
            </Badge>
            <h2 className="text-4xl lg:text-5xl font-semibold">We deliver results</h2>
        </div>
        {testimonials.map((t, i) => (
          <div data-animation="fadeInUp" data-delay="0.15"
            key={i}
            className="flex flex-wrap mb-4 last:mb-0 items-center border-t border-zinc-200 dark:border-zinc-800 py-12 px-4 lg:px-16"
          >
            
            {/* Left */}
            <div className="w-full md:w-4/12 px-4 mb-6 md:mb-0">
              <div className="text-left">
                <div className="text-5xl lg:text-6xl font-bold text-zinc-900 dark:text-white">
                  {t.stat}
                </div>
                <p className="text-primary mt-2">
                  {t.label}
                </p>
              </div>
            </div>

            {/* Right */}
            <div className="w-full md:w-8/12 px-4">
              {/* Content */}
                <p className="text-2xl lg:text-3xl font-medium leading-relax dark:text-zinc-300 mb-8">
                  “{t.content}”
                </p>

                {/* Footer */}
                <div className="flex items-center gap-4">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden">
                    <Image
                      src={t.avatar}
                      alt={t.name}
                      width={48}
                      height={48}
                      className="object-cover"
                    />
                  </div>

                  <div>
                    <div className="font-semibold text-zinc-900 dark:text-white">
                      {t.name}
                    </div>
                    <div className="text-sm text-zinc-500 dark:text-zinc-400">
                      {t.role}
                    </div>
                  </div>
                </div>
            </div>

          </div>
        ))}

      </div>
    </section>
  );
}