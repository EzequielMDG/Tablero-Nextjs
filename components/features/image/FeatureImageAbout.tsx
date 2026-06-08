"use client";

import Image from "next/image";
import { StarFourIcon } from "@phosphor-icons/react";
import ButtonHoverArrow from "@/components/ui/buttons/ButtonHoverArrow";
import Badge from "@/components/ui/Badge";

export default function FeatureImageAbout() {
  return (
    <section className="relative py-16 lg:py-24 bg-gradient-to-r from-zinc-50 to-transparent dark:from-zinc-900">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">

        {/* Row */}
        <div className="flex flex-wrap -mx-4 justify-around items-center">

         

          {/* Content Column */}
          <div className="w-full order-last lg:order-1 lg:w-6/12 lg:pe-16 px-4">
            <div className="max-w-xl">

              <div data-animation="fadeInLeft" data-delay="0.15">
                {/* Badge */}
              <Badge className="gap-1 mb-5">
                <StarFourIcon weight="fill" size={14} />
                Who We Are
              </Badge>

              {/* Title */}
              <h2 className="mb-5 text-4xl lg:text-5xl font-semibold tracking-tight">
                We build impactful digital experiences
              </h2>
              </div>

              {/* Description */}
              <p data-animation="fadeInLeft" data-delay="0.30" className="mb-10 text-lg dark:text-gray-300">
                We help businesses grow by crafting high-quality digital
                products that combine design, technology, and strategy.
                Our team focuses on delivering results that matter.
              </p>

              {/* Mission & Vision */}
              <div className="grid sm:grid-cols-2 gap-6 mb-10">

                <div data-animation="fadeInLeft" data-delay="0.15" className="bg-white rounded-xl dark:bg-black/20 p-6">
                  <h3 className="text-xl font-semibold mb-2">
                    Our Mission
                  </h3>
                  <p className="dark:text-zinc-300">
                    To empower businesses with scalable and efficient
                    digital solutions that drive real growth.
                  </p>
                </div>

                <div data-animation="fadeInLeft" data-delay="0.30" className="bg-white rounded-xl dark:bg-black/20 p-6">
                  <h3 className="text-xl font-semibold mb-2">
                    Our Vision
                  </h3>
                  <p className="dark:text-zinc-300">
                    To become a global leader in delivering innovative
                    and user-focused digital experiences.
                  </p>
                </div>

              </div>

              {/* Button */}
              <div data-animation="fadeInLeft" data-delay="0.15">
                <ButtonHoverArrow
                href="/about"
                className="bg-primary hover:bg-primary-deep text-white"
              >
                Learn More
              </ButtonHoverArrow>
              </div>

            </div>
          </div>

           {/* Image Column */}
          <div className="w-full order-1 lg:order-last mb-9 lg:mb-0 lg:w-5/12 px-4 mb-12 lg:mb-0">
            <div className="relative">

              {/* Experience Badge */}
              <div className="absolute end-4 bottom-4 z-10 bg-white dark:bg-zinc-900 shadow-lg rounded-xl p-6">
                <p className="text-5xl lg:text-7xl font-semibold text-orange-500 mb-3" data-countup="21" data-suffix="+"></p>
                <p className="text-lg">
                  Years Experience
                </p>
              </div>

              {/* Image */}
              <Image
                src="/images/960x1140/2.jpg"
                alt="about"
                width={960}
                height={1140}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw"
                className="w-full h-auto rounded-xl shadow-lg"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}