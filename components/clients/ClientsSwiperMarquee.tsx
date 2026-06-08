"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, FreeMode } from "swiper/modules";

import "swiper/css";

import AirBnbLogo from "@/components/brands/AirBnb";
import AmazonLogo from "@/components/brands/Amazon";
import GoogleLogo from "@/components/brands/Google";
import HubSpotLogo from "@/components/brands/HubSpot";
import ZendeskLogo from "@/components/brands/Zendesk";
import KaplanLogo from "@/components/brands/Kaplan";

export default function ClientsSwiperMarquee() {
  const brands = [
    AirBnbLogo,
    AmazonLogo,
    GoogleLogo,
    HubSpotLogo,
    ZendeskLogo,
    KaplanLogo,
  ];

  // repeat 3 times (18 total)
  const repeatedBrands = [...brands, ...brands, ...brands];

  return (
    <section className="relative bg-zinc-100 dark:bg-zinc-900">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-16 lg:py-24">
        
        {/* Title */}
        <h2 className="text-center text-2xl lg:text-3xl font-semibold mb-12">
          Trusted by 2000+ companies across the globe
        </h2>

        {/* Swiper */}
        <Swiper
        key={"clients-swiper"}
          modules={[Autoplay, FreeMode]}
          className="swiper-marguee"
          slidesPerView="auto"
          spaceBetween={0}
          freeMode={true}
          centeredSlides={true}
          loop={true}
          speed={7000}
          allowTouchMove={false}
          autoplay={{
            delay: 1,
            disableOnInteraction: false,
          }}
        >
          {repeatedBrands.map((Brand, index) => (
            <SwiperSlide key={index} className="!w-auto flex items-center justify-center px-3">
              <div className="w-70 h-30 flex items-center justify-center rounded-2xl bg-white dark:bg-zinc-800">
                <Brand className="h-10" />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

      </div>
    </section>
  );
}