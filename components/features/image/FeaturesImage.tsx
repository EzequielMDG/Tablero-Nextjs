"use client";

import Image from "next/image";
import { StarFourIcon } from "@phosphor-icons/react";
import ButtonHoverArrow from "@/components/ui/buttons/ButtonHoverArrow";
import Badge from "@/components/ui/Badge";

export default function FeatureImage() {
  return (
    <section className="relative py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="flex flex-wrap -mx-4 justify-around items-center">
          {/* Image */}
          <div data-animation="fadeInUp" data-delay="0.15" className="w-full lg:w-5/12 md:w-8/12 sm:w-10/12 px-4 mb-12 lg:mb-0">
            <div className="relative">
              <div className="absolute w-full h-[75%] rounded-xl start-0 bottom-0 bg-orange-500 rounded-2xl"></div>
              <Image
                src="/images/backgrounds/trans1.png"
                alt="productivity"
                width={700}
                height={823}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw"
                className="w-full h-auto rounded-2xl relative"
              />
            </div>
          </div>

          {/* Content */}
          <div className="w-full px-4 lg:w-6/12 lg:ps-16">
          <div className="mb-5" data-animation="fadeInUp" data-delay="0.15">

            <Badge className="gap-1">
              <StarFourIcon weight="fill" size={16} />
              Productivity
            </Badge>
          </div>

            <h2 data-animation="fadeInUp" data-delay="0.15" className="mb-6 text-4xl lg:text-5xl font-semibold tracking-tight">
              Simplify your workflow and move faster
            </h2>

            <p data-animation="fadeInUp" data-delay="0.15" className="mb-8 text-lg dark:text-gray-300">
              Our platform helps teams organize projects, automate repetitive
              tasks, and track progress in real time. Built for modern teams who
              want speed, clarity, and efficiency.
            </p>

            <ul data-animation="fadeInUp" data-delay="0.15" className="space-y-3 mb-8">
              {[
                "Real-time collaboration across your entire team",
                "Powerful automation to eliminate repetitive tasks",
                "Advanced analytics and performance insights",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <StarFourIcon
                    size={16}
                    weight="fill"
                    className="mt-1 text-orange-500 shrink-0"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div data-animation="fadeInUp" data-delay="0.15">
            <ButtonHoverArrow
              href="/features"
              className="bg-primary hover:bg-primary-deep text-white"
            >
              Learn More
            </ButtonHoverArrow>
            </div>
          </div>

          
        </div>
      </div>
    </section>
  );
}