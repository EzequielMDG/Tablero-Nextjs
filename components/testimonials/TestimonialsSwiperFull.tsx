"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

import Image from "next/image";
import { QuotesIcon, StarFourIcon } from "@phosphor-icons/react";
import Badge from "@/components/ui/Badge";
import ButtonHoverText from "@/components/ui/buttons/ButtonHoverText";

const testimonials = [
  {
    name: "Nikita Millton",
    image: "/images/960x900/3.jpg",
    review:
      "It is really refreshing to work with this bootstrap theme which is truly helpful in the development of one of my client’s website.",
  },
  {
    name: "Emma Watson",
    image: "/images/960x900/2.jpg",
    review:
      "This template made our workflow faster and more efficient. Highly recommended for modern projects.",
  },
  {
    name: "John Carter",
    image: "/images/960x900/1.jpg",
    review:
      "Clean, flexible and easy to customize. Exactly what we needed for our business website.",
  },
];

export default function TestimonialsSwiperFull() {
  return (
    <section className="relative bg-zinc-800">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-16 lg:py-24">

        {/* Top Heading (same as previous) */}
        <div className="mb-12 flex flex-wrap -mx-4 items-end">
          <div className="w-full px-4 md:w-8/12 mb-4 md:mb-0">
            <Badge className="gap-1 mb-5">
              <StarFourIcon size={14} weight="fill" /> Testimonials
            </Badge>
            <h2 className="text-4xl lg:text-5xl font-semibold tracking-tight text-white max-w-xl">
              Don&apos;t take our words for it, See what our clients say
            </h2>
          </div>
          <div className="w-full px-4 md:w-4/12 md:text-end">
            <ButtonHoverText href="/home/creative" className="bg-white text-zinc-900">
              View customer stories
            </ButtonHoverText>
          </div>
        </div>

        {/* Swiper */}
        <Swiper
          key="testimonial-full"
          modules={[Pagination]}
          slidesPerView={1}
          spaceBetween={24}
          pagination={{ clickable: true }}
          autoHeight={true}
          observer
          observeParents
          style={
            {
              "--swiper-pagination-color": "var(--color-primary)",
              "--swiper-pagination-bullet-inactive-opacity":"0.5",
              paddingBottom: "40px",
            } as React.CSSProperties
          }
        >
          {testimonials.map((item, i) => (
            <SwiperSlide key={i}>
              
              <div className="flex flex-col md:flex-row items-center bg-white dark:bg-black rounded-xl overflow-hidden">
                
                {/* Image Side */}
                <div className="md:w-6/12 w-full">
                  <div className="relative">
                    <Image
                      src={item.image}
                      alt={item.name}
                      width={960}
                      height={900}
                      className="w-full h-auto"
                    />

                    {/* Desktop Divider */}
                    <svg
                      className="absolute hidden md:block end-0 top-0 h-full -me-px -mb-px text-white dark:text-black"
                      preserveAspectRatio="none"
                      width="58"
                      height="583"
                      viewBox="0 0 58 583"
                      fill="none"
                    >
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M0 583L9.66667 534.417C19.3333 485.833 38.6667 388.667 39.7407 291.5C40.8148 194.333 23.6296 97.1667 15.037 48.5833L6.44444 0H58V48.5833C58 97.1667 58 194.333 58 291.5C58 388.667 58 485.833 58 534.417V583H0Z"
                        fill="currentColor"
                      />
                    </svg>

                    {/* Mobile Divider */}
                    <svg
                      className="absolute bottom-0 start-0 md:hidden -mb-1 text-white dark:text-black"
                      width="100%"
                      height="48"
                      preserveAspectRatio="none"
                      viewBox="0 0 1200 64"
                      fill="none"
                    >
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M0 0L100 10.6667C200 21.3333 400 42.6667 600 43.8519C800 45.037 1000 26.0741 1100 16.5926L1200 7.11111V64H1100C1000 64 800 64 600 64C400 64 200 64 100 64H0L0 0Z"
                        fill="currentColor"
                      />
                    </svg>

                  </div>
                </div>

                {/* Content Side */}
                <div className="md:w-6/12 w-full">
                  <blockquote className="text-center mb-0 px-6 lg:px-8 py-6 lg:py-10">
                    
                    {/* Quote Icon */}
                    <div className="mb-9 flex justify-center">
                      <QuotesIcon
                        size={48}
                        className="text-primary dark:text-white/40"
                      />
                    </div>

                    {/* Text */}
                    <p className="mb-5 text-2xl font-semibold lg:w-3/4 mx-auto leading-normal">
                      “ {item.review} ”
                    </p>

                    {/* Footer */}
                    <footer className="pb-4 lg:pb-0">
                      <span className="text-primary font-semibold">
                        {item.name}
                      </span>
                    </footer>

                  </blockquote>
                </div>

              </div>

            </SwiperSlide>
          ))}
        </Swiper>

      </div>
    </section>
  );
}