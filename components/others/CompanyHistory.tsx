"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

const historyData = [
  {
    time: "Present",
    year: "2026",
    title: "New Next.js 16 and TailwindCss 4 release with enhanced features",
    description:
      "Lorem ipsum is text commonly used in the graphic, print, and publishing industries for previewing layouts and visual mockups.",
    color: "bg-primary",
  },
  {
    time: "Dec",
    year: "2024",
    title: "Redesigned and rebuilt with bootstrap 5",
    description:
      "Lorem ipsum is text commonly used in the graphic, print, and publishing industries for previewing layouts and visual mockups.",
    color: "bg-primary/70",
  },
  {
    time: "May",
    year: "2020",
    title: "Achieved 5k users milestone",
    description:
      "Lorem ipsum is text commonly used in the graphic, print, and publishing industries for previewing layouts and visual mockups.",
    color: "bg-primary/50",
  },
  {
    time: "June",
    year: "2018",
    title: "Upgraded with bootstrap 4 and Sass",
    description:
      "Lorem ipsum is text commonly used in the graphic, print, and publishing industries for previewing layouts and visual mockups.",
    color: "bg-primary/30",
  },
  {
    time: "July",
    year: "2016",
    title: "Complete redesign and development with Sass",
    description:
      "Lorem ipsum is text commonly used in the graphic, print, and publishing industries for previewing layouts and visual mockups.",
    color: "bg-primary/20",
  },
  {
    time: "August",
    year: "2014",
    title: "Initial Release with Bootstrap 3",
    description:
      "Lorem ipsum is text commonly used in the graphic, print, and publishing industries for previewing layouts and visual mockups.",
    color: "bg-primary/10",
  },
];

export default function CompanyHistory() {
  return (
    <section className="relative overflow-hidden bg-zinc-50 dark:bg-zinc-900">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-16 lg:py-24 relative z-10">
        
        {/* Heading */}
        <div className="mb-12">
          <h2 className="text-4xl lg:text-5xl font-semibold tracking-tight" data-text-split>
            A brief history
          </h2>
        </div>

        {/* Swiper */}
        <Swiper
          spaceBetween={0}
          slidesPerView={"auto"}
          grabCursor={true}
          className="!overflow-visible"
        >
          {historyData.map((item, index) => (
            <SwiperSlide
              key={index}
              className="!w-[320px]"
              data-animation="fadeInUp"
              data-delay={`${(index + 1) * 0.15}`}
            >
              <div>
                {/* Top */}
                <div className="pe-12 lg:pe-16 pb-3">
                  <p className="text-zinc-400 font-mono italic mb-3">
                    {item.time}
                  </p>
                  <h3 className="text-3xl lg:text-4xl font-semibold">
                    {item.year}
                  </h3>
                </div>

                {/* Divider */}
                <div
                  className={`w-full my-4 h-0.5 ${item.color} relative before:content-[''] before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:w-5 before:h-5 before:rounded-full ${item.color} before:border-4 before:border-zinc-50 dark:before:border-zinc-900 before:bg-primary`}
                />

                {/* Content */}
                <div className="pe-12 lg:pe-16 pt-3">
                  <h5 className="mb-4 text-xl font-semibold">
                    {item.title}
                  </h5>
                  <p className="text-zinc-700 dark:text-zinc-300">
                    {item.description}
                  </p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

      </div>
    </section>
  );
}