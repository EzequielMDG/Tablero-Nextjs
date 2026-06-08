"use client";

import Image from "next/image";
import { PlayIcon, StarIcon } from "@phosphor-icons/react";
import Badge from "../ui/Badge";
import ButtonHoverText from "../ui/buttons/ButtonHoverText";
import VideoButton from "../ui/VideoButton";

type HeroContent = {
    label?: string;
    title: string;
    description: string;
    primaryCta: string;
    secondaryCta?: string;
};

export default function HeroDarkWithImage() {
    const content: HeroContent = {
        label: "Business growth",
        title: "Real-life strategy to reach your goals.",
        description:
            "Scelerisque dignissim in leo at magna donec mi metus ipsum luctus nam elit sociis luctus et aliquam libero.",
        primaryCta: "Get Started",
        secondaryCta: "Learn More",
    };

    return (
        <section className="relative pt-12 bg-gradient-to-tr from-violet-900 via-mist-900 to-purple-900 text-white overflow-hidden has-first-dark">
            {/* Background gradient / subtle effect */}
            <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" width="1920" height="1080">
                <g transform="translate(1920, 0)">
                    <path d="M0 972C-116.6 943.1 -233.3 914.2 -362.8 875.8C-492.3 837.5 -634.7 789.6 -687.3 687.3C-740 585 -702.9 428.2 -735.4 304.6C-767.9 181 -870 90.5 -972 0L0 0Z" className="text-black" fill="currentColor" opacity={.1} />
                    <path d="M0 486C-58.3 471.6 -116.6 457.1 -181.4 437.9C-246.1 418.7 -317.3 394.8 -343.7 343.7C-370 292.5 -351.5 214.1 -367.7 152.3C-384 90.5 -435 45.2 -486 0L0 0Z" className="text-black" fill="currentColor" opacity={.15} /></g>
            </svg>
            <div className="max-w-7xl mx-auto px-4 lg:px-8 py-16 lg:py-24 relative z-10">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left Content */}
                    <div>
                        {content.label && (
                            <Badge variant="transparent" className="mb-5">
                                {content.label}
                            </Badge>
                        )}

                        <h1 className="text-5xl lg:text-6xl font-extrabold tracking-tight mb-6">
                            {content.title}
                        </h1>

                        <p className="text-white/75 text-base md:text-lg mb-8 max-w-lg">
                            {content.description}
                        </p>

                        {/* Buttons */}
                        <div className="flex items-center gap-4 mb-6">
                            <ButtonHoverText size="large" href="#" className="bg-primary text-white">
                                {content.primaryCta}
                            </ButtonHoverText>

                            {content.secondaryCta && (
                                <ButtonHoverText size="large" href="#" className="border border-white/20 hover:border-white">
                                    {content.secondaryCta}
                                </ButtonHoverText>
                            )}
                        </div>

                        {/* Rating */}
                        <div className="flex items-center gap-2 text-sm text-zinc-400">
                            <div className="flex items-center gap-1 text-yellow-400">
                                {[...Array(5)].map((_, i) => (
                                    <StarIcon key={i} size={16} weight="fill" />
                                ))}
                            </div>

                            <span className="text-white font-medium">4.5</span>
                            <span>(4.5K reviews)</span>
                        </div>
                    </div>

                    {/* Right Image */}
                    <div className="relative">
                        <div className="relative rounded-2xl overflow-hidden">
                            <Image
                                src="/images/960x900/3.jpg"
                                alt="Hero Image"
                                width={960}
                                height={900}
                                className="w-full h-auto object-cover"
                                priority
                            />
                            <VideoButton src="https://vimeo.com/167338879"
                             className="flex items-center justify-center transition-all duration-300 gap-2 text-sm text-zinc-900 size-20 bg-white hover:bg-primary hover:text-white rounded-full px-4 py-2 absolute bottom-4 end-4 shadow-lg">
                                    <PlayIcon size={24} weight="fill" />
                                </VideoButton>
                        </div>

                        {/* Optional glow */}
                        <div className="absolute -inset-4 -z-10 bg-gradient-to-tr from-indigo-500/20 via-purple-500/20 to-pink-500/20 blur-2xl rounded-3xl" />
                    </div>
                </div>
            </div>
        </section>
    );
}