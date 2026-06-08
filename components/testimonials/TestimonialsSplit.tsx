"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

import Image from "next/image";
import { QuotesIcon } from "@phosphor-icons/react";

const testimonials = [
    {
        name: "John Carter",
        position: "CEO, CarterTech",
        image: "/images/avatar/1.jpg",
        review:
            "This service completely transformed our workflow. The results were beyond expectations dolor sit amet consectetur adipiscing elit.",
    },
    {
        name: "Emma Watson",
        position: "Marketing Head, BrightCo",
        image: "/images/avatar/2.jpg",
        review:
            "Highly professional team with excellent support. We saw immediate improvements dolor sit amet consectetur adipiscing elit.",
    },
    {
        name: "Michael Brown",
        position: "Founder, StartX",
        image: "/images/avatar/3.jpg",
        review:
            "A game changer for our business. Clean design and smooth experience dolor sit amet consectetur adipiscing elit.",
    },
];

export default function TestimonialsSplit() {
    return (
        <section className="relative">
            <div className="max-w-7xl mx-auto px-4 lg:px-8 py-16 lg:py-24">

                {/* Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-4 items-stretch">

                    {/* Left Image */}
                    <div className="relative rounded-2xl max-w-2xl overflow-hidden">
                        <div className="relative">
                            <Image
                            src="/images/960x900/2.jpg"
                            alt="Testimonials"
                            width={960}
                            height={900}
                            className="object-cover rounded-2xl"
                            priority
                        />
                        <div className="absolute w-[calc(100%-2rem)] bottom-4 start-4 p-6 rounded-2xl bg-white dark:bg-black/75 text-center">
                        <h3 className="text-2xl font-semibold text-zinc-900 dark:text-white">99% Customer Satisfication</h3>
                        </div>
                        </div>
                    </div>

                    {/* Right Content */}
                    <div className="flex flex-col justify-end h-full">
                        <div className="mb-auto mb-7">
                            <div className="flex flex-items-center -space-x-2 mb-9 xl:ps-12">
                                {/**Users avatar group */}
                                <Image
                                    src="/images/avatar/1.jpg"
                                    alt="avatar"
                                    width={48}
                                    height={48}
                                    className="rounded-full object-cover border-2 border-white dark:border-black"
                                />
                                <Image
                                    src="/images/avatar/9.jpg"
                                    alt="avatar"
                                    width={48}
                                    height={48}
                                    className="rounded-full object-cover border-2 border-white dark:border-black"
                                />
                                <Image
                                    src="/images/avatar/5.jpg"
                                    alt="avatar"
                                    width={48}
                                    height={48}
                                    className="rounded-full object-cover border-2 border-white dark:border-black"
                                />
                                <span className="h-[48px] border-2 border-white dark:border-black px-4 rounded-full bg-primary flex items-center text-sm font-semibold text-white">+228K users</span>
                            </div>
                        </div>
                        <div className="xl:p-12">
                            <Swiper key="split-swiper"
                                style={
                                    {
                                        "--swiper-pagination-color": "var(--color-primary)",
                                        "--swiper-pagination-bottom": "0px",
                                        paddingBottom: "30px",
                                    } as React.CSSProperties
                                }
                                modules={[Pagination]}
                                slidesPerView={1}
                                spaceBetween={24}
                                observer={true}
                                observeParents={true}
                                pagination={{ clickable: true }}
                            >
                                {testimonials.map((item, i) => (
                                    <SwiperSlide key={i}>

                                        <div className="h-full flex flex-col">

                                            {/* Quote */}
                                            <QuotesIcon
                                                size={48}
                                                className="text-primary mb-4"
                                            />

                                            {/* Review */}
                                            <p className="text-2xl leading-relax mb-6">
                                                {item.review}
                                            </p>

                                            {/* User */}
                                            <div className="flex items-center gap-3 mt-auto">
                                                <Image
                                                    src={item.image}
                                                    alt={item.name}
                                                    width={48}
                                                    height={48}
                                                    className="rounded-full object-cover"
                                                    sizes="48px"
                                                />
                                                <div>
                                                    <h4 className="text-base font-semibold">
                                                        {item.name}
                                                    </h4>
                                                    <p className="text-sm text-zinc-500 dark:text-zinc-400">
                                                        {item.position}
                                                    </p>
                                                </div>
                                            </div>

                                        </div>

                                    </SwiperSlide>
                                ))}
                            </Swiper>
                        </div>

                    </div>
                </div>

            </div>
        </section>
    );
}