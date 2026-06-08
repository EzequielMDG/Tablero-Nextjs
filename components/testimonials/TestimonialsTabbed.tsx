"use client";

import Image from "next/image";
import { QuotesIcon } from "@phosphor-icons/react";

const testimonials = [
  {
    id: "john",
    name: "John Carter",
    role: "CEO, CarterTech",
    image: "/images/avatar/1.jpg",
    review:
      "Loved working with the beautiful theme. Everything clean and professional, also very helpful throughout the customisation. Looking forward to buy more license of Assan again in the future.",
  },
  {
    id: "emma",
    name: "Emma Watson",
    role: "Marketing Head, BrightCo",
    image: "/images/avatar/2.jpg",
    review:
      "Loved working with the beautiful theme. Everything clean and professional, also very helpful throughout the customisation. Looking forward to buy more license of Assan again in the future.",
  },
  {
    id: "michael",
    name: "Michael Brown",
    role: "Founder, StartX",
    image: "/images/avatar/3.jpg",
    review:
      "Loved working with the beautiful theme. Everything clean and professional, also very helpful throughout the customisation. Looking forward to buy more license of Assan again in the future.",
  },
];

export default function TestimonialsTabbed() {
  return (
    <section className="relative">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-16 lg:py-24">
        
        {/* Title */}
        <h2 className="text-center text-4xl lg:text-5xl font-semibold tracking-tight mb-12">
          What our clients say
        </h2>

        {/* Tab Content */}
        <div className="tab-content text-center max-w-4xl mx-auto">
          {testimonials.map((item, index) => (
            <div
              key={item.id}
              className={`tab-pane fade ${
                index === 0 ? "show active" : ""
              }`}
              id={item.id}
              role="tabpanel"
              aria-labelledby={`${item.id}-tab`}
            >
             <div className="mb-12">
                 <QuotesIcon
                size={48}
                weight="fill"
                className="mx-auto text-primary mb-6"
              />

              <p className="text-xl lg:text-3xl max-w-3xl mx-auto leading-relax">
                {item.review}
              </p>
            </div>
            </div>
          ))}
        </div>

        {/* Tabs Nav */}
        <ul
          className="nav nav-tabs flex flex-wrap justify-center gap-6"
          role="tablist"
        >
          {testimonials.map((item, index) => (
            <li key={item.id} className="nav-item" role="presentation">
              <button
                className={`nav-link flex items-center cursor-pointer gap-3 px-4 py-2 rounded-lg transition-all ${
                  index === 0 ? "active" : ""
                }`}
                id={`${item.id}-tab`}
                data-bs-toggle="tab"
                data-bs-target={`#${item.id}`}
                type="button"
                role="tab"
                aria-controls={item.id}
                aria-selected={index === 0 ? "true" : "false"}
              >
                <Image
                  src={item.image}
                  alt={item.name}
                  width={40}
                  height={40}
                  className="rounded-full object-cover"
                  sizes="40px"
                />
                <div className="text-left">
                  <div className="text-lg font-semibold">
                    {item.name}
                  </div>
                  <div className="text-sm opacity-75">
                    {item.role}
                  </div>
                </div>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}