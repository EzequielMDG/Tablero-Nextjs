"use client";

import Image from "next/image";
import { ReactNode } from "react";
import Badge from "../ui/Badge";

interface Testimonial {
  content: ReactNode;
  name: string;
  role: string;
  avatar: string;
}

const testimonials: Testimonial[] = [
  {
    content: (
      <>
        Working with this team has been a{" "}
        <span className="text-primary font-semibold">game changer</span>{" "}
        for our enterprise workflows. Their platform scaled effortlessly with
        our growing demands and delivered exceptional performance across all
        regions. The attention to detail, support, and reliability truly set
        them apart.
      </>
    ),
    name: "David Anderson",
    role: "VP of Engineering, Fintech Corp",
    avatar: "/images/avatar/8.jpg",
  },
];

export default function TestimonialSingle() {
  const t = testimonials[0];

  return (
    <section className="relative">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-16 lg:py-24">

        <div className="max-w-4xl mx-auto text-center" data-animation="zoomIn">
            <Badge className="mb-5 lg:mb-7">
                Enterprise Customer
            </Badge>
          {/* Content */}
          <p className="text-2xl lg:text-3xl font-medium leading-relaxed tracking-normal text-zinc-900 dark:text-zinc-200 mb-10">
            “{t.content}”
          </p>
          {/* Footer */}
          <div className="flex items-center justify-center gap-4 text-left">
            {/* Avatar */}
            <div className="relative w-16 h-16 rounded-full overflow-hidden">
              <Image
                src={t.avatar}
                alt={t.name}
                width={64}
                height={64}
                className="object-cover"
              />
            </div>
            {/* Name + Role */}
            <div>
              <h5 className="font-semibold text-xl text-zinc-900 dark:text-white">
                {t.name}
              </h5>
              <div className="text-zinc-700 dark:text-zinc-500">
                {t.role}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}