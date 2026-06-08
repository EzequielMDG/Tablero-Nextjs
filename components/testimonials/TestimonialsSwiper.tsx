"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

import Image from "next/image";
import { QuotesIcon, StarFourIcon } from "@phosphor-icons/react";
import ButtonHoverText from "@/components/ui/buttons/ButtonHoverText";
import Badge from "@/components/ui/Badge";

const testimonials = [
    {
        name: "John Carter",
        position: "CEO, CarterTech",
        image: "/images/avatar/1.jpg",
        review:
            "This service completely transformed our workflow. The results were beyond expectations dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis.",
    },
    {
        name: "Emma Watson",
        position: "Marketing Head, BrightCo",
        image: "/images/avatar/2.jpg",
        review:
            "Highly professional team with excellent support. We saw immediate improvements dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis.",
    },
    {
        name: "Michael Brown",
        position: "Founder, StartX",
        image: "/images/avatar/3.jpg",
        review:
            "A game changer for our business. Clean design and smooth experience dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis.",
    },
    {
        name: "Sophia Lee",
        position: "Product Manager, Nova",
        image: "/images/avatar/4.jpg",
        review:
            "Absolutely loved the attention to detail. Everything works flawlessly dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis.",
    },
    {
        name: "David Miller",
        position: "CTO, DevCore",
        image: "/images/avatar/7.jpg",
        review:
            "Reliable, scalable, and beautifully built. Highly recommended dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis.",
    },
    {
        name: "Olivia Taylor",
        position: "Designer, Creatives",
        image: "/images/avatar/6.jpg",
        review:
            "The UI/UX quality is top-notch. It made our product stand out instantly dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis.",
    },
];

export default function TestimonialsSwiper() {
    return (
        <section className="relative bg-primary/5 dark:bg-zinc-900">
            <div className="max-w-7xl mx-auto px-4 lg:px-8 py-16 lg:py-24">
                <div className="mb-12 flex flex-wrap -mx-4 items-end">
                    <div className="w-full px-4 md:w-8/12 mb-4 md:mb-0">
                        <Badge className="gap-1 mb-5">
                            <StarFourIcon size={14} weight="fill" /> Testimonials
                        </Badge>
                        <h2 className="text-4xl lg:text-5xl font-semibold tracking-tight max-w-xl">
                            Don&apos;t take our words for it, See what our clients say
                        </h2>
                    </div>
                    <div className="w-full px-4 md:w-4/12 md:text-end">
                        <div>
                            <ButtonHoverText href="#" className="bg-white text-zinc-900">
                                View customer stories
                            </ButtonHoverText>
                        </div>
                    </div>
                </div>
                <Swiper
                    style={
                        {
                            "--swiper-pagination-color": "var(--color-primary)",
                            "--swiper-pagination-bottom": "-5px",
                            "paddingBottom": "40px",
                        } as React.CSSProperties
                    }
                    modules={[Pagination]}
                    spaceBetween={24}
                    slidesPerView={1}
                    pagination={{ clickable: true }}
                    breakpoints={{
                        768: { slidesPerView: 2 },
                        1024: { slidesPerView: 3 },
                    }}
                >
                    {testimonials.map((item, i) => (
                        <SwiperSlide key={i}>
                            <div className="h-full bg-white dark:bg-white/10 p-6 lg:p-9 rounded-xl flex flex-col justify-between">
                                <QuotesIcon
                                    size={48}
                                    className="text-primary dark:text-white/40 mb-4"
                                />
                                <p className="mb-6 leading-relaxed">
                                    {item.review}
                                </p>
                                <div className="flex items-center gap-3 mt-auto">
                                    <Image
                                        src={item.image}
                                        alt={item.name}
                                        width={48}
                                        height={48}
                                        className="rounded-full object-cover"
                                    />
                                    <div>
                                        <h4 className="text-lg font-semibold">
                                            {item.name}
                                        </h4>
                                        <p className="text-xs text-zinc-600 dark:text-zinc-300">
                                            {item.position}
                                        </p>
                                    </div>
                                </div>

                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </section>
    );
}