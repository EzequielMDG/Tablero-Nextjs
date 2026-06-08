"use client";

import { useRef, useEffect, useState } from "react";
import ButtonHoverText from "../ui/buttons/ButtonHoverText";

export default function HeroVideo() {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [loaded, setLoaded] = useState(false);

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;
        video.play().catch(() => { });
    }, []);

    return (
        <section className="relative w-full h-screen overflow-hidden has-first-dark">
            {/*Video*/}
            <video
                ref={videoRef}
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${loaded ? "opacity-100" : "opacity-0"
                    }`}
                src="/images/videos/officeloop.mp4"
                poster="/images/videos/officeloop-cover.jpg"
                autoPlay
                loop
                muted
                playsInline
                onCanPlay={() => setLoaded(true)}
            />

            {/*Overlay*/}
            <div className="absolute inset-0 bg-black/75" />
            <div className="absolute inset-0 flex items-end justify-start z-0">
                <div className="w-full max-w-7xl mx-auto px-8 pb-24 md:px-16 md:pb-28 lg:px-8 lg:pb-32 flex flex-col gap-5">
                    {/* Title */}
                    <h1 className="text-5xl lg:text-6xl max-w-2xl
              font-extrabold leading-[1.08] tracking-tight
              text-white">
                        Building bold brands <span className="text-zinc-300">with thoughtful design</span>
                    </h1>

                    {/*Paragraph*/}
                    <p className="max-w-xl text-base sm:text-lg leading-relaxed text-zinc-300">
                        Duis aute irure dolor in voluptate velit esse cillum dolore eu fugiat nulla pariatur
                        excepteur sint occaecat cupidatat non proident
                    </p>

                    {/*Button*/}
                    <div className="pt-5">
                        <ButtonHoverText href="#" size="large"
                            className="bg-white text-zinc-900 hover:bg-primary hover:text-white"
                        >
                            Book a tour
                        </ButtonHoverText>
                    </div>

                </div>
            </div>
        </section>
    );
}