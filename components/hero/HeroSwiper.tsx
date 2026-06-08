"use client"

import Image from "next/image"
import { Swiper, SwiperSlide } from "swiper/react"
import { Navigation, Pagination, Autoplay, Parallax } from "swiper/modules"

import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"
import ButtonHoverArrow from "@/components/ui/buttons/ButtonHoverArrow"

export default function SwiperHero() {
    return (
        <section className="w-full has-first-dark">
            <Swiper style={
                {
                    "--swiper-navigation-color": "#fff",
                    "--swiper-pagination-color": "#fff",
                    "--swiper-navigation-size": "22px",
                    "--swiper-navigation-sides-offset": "1rem"
                } as React.CSSProperties
            }
                modules={[Navigation, Pagination, Autoplay, Parallax]}
                navigation
                parallax={true}
                speed={1600}
                pagination={{ clickable: true }}
                autoplay={{ delay: 2000 }}
                loop
                className="w-full h-[100vh]"
            >
                {/* Slide 1 */}
                <SwiperSlide>
                    <div className="relative w-full h-full pt-12">
                        <Image
                            src="/images/backgrounds/bg1.jpg"
                            alt="Hero Slide 1"
                            fill
                            className="object-cover"
                            priority
                        />

                        <div className="absolute px-4 lg:px-8 overflow-hidden inset-0 flex items-center justify-start text-white bg-black/80">
                            <div className="max-w-4xl mx-auto text-center lg:px-12 lg:pt-12 relative z-1" data-swiper-parallax="2000">
                                <h2 className="text-4xl lg:text-7xl tracking-tight font-semibold mb-5">
                                    Strategic Solutions for Modern Businesses
                                </h2>
                                <p className="mb-9 max-w-md mx-auto text-lg">
                                    From startups to global enterprises, we help businesses evolve faster.
                                </p>
                                 <ButtonHoverArrow href="/" size="large"
                                className="bg-primary text-white hover:bg-primary-deep">
                                    Learn More
                                </ButtonHoverArrow>
                            </div>
                        </div>
                    </div>
                </SwiperSlide>

                {/* Slide 2 */}
                <SwiperSlide>
                    <div className="relative w-full h-full pt-12">
                        <Image
                            src="/images/backgrounds/bg2.jpg"
                            alt="Hero Slide 2"
                            fill
                            className="object-cover"
                        />

                        <div className="absolute px-4 lg:px-8 overflow-hidden inset-0 flex items-center justify-start text-white bg-black/80">
                            <div className="max-w-4xl mx-auto text-center lg:px-12 lg:pt-12 relative z-1" data-swiper-parallax="2000">
                                <h2 className="text-4xl lg:text-7xl tracking-tight font-semibold mb-5">
                                    Driving Growth through Smart Consulting
                                </h2>
                                <p className="mb-9 max-w-md mx-auto text-lg">
                                    Partnering with ambitious companies to solve complex challenges.
                                </p>
                                 <ButtonHoverArrow href="/" size="large"
                                className="bg-primary text-white hover:bg-primary-deep">
                                    Learn More
                                </ButtonHoverArrow>
                            </div>
                        </div>
                    </div>
                </SwiperSlide>

                {/* Slide 3 */}
                <SwiperSlide>
                    <div className="relative w-full h-full pt-12">
                        <Image
                            src="/images/backgrounds/bg3.jpg"
                            alt="Hero Slide 3"
                            fill
                            className="object-cover"
                        />

                        <div className="absolute px-4 lg:px-8 overflow-hidden inset-0 flex items-center justify-start text-white bg-black/80">
                            <div className="max-w-4xl mx-auto text-center lg:px-12 lg:pt-12 relative z-1" data-swiper-parallax="2000">
                                <h2 className="text-4xl lg:text-7xl tracking-tight font-semibold mb-5">
                                    Grow your Business with Confidence
                                </h2>
                                <p className="mb-9 max-w-md mx-auto text-lg">
                                    From startups to global enterprises, we help businesses evolve faster.
                                </p>
                                <ButtonHoverArrow href="/" size="large"
                                className="bg-primary text-white hover:bg-primary-deep">
                                    Learn More
                                </ButtonHoverArrow>
                            </div>
                        </div>
                    </div>
                </SwiperSlide>

            </Swiper>
        </section>
    )
}