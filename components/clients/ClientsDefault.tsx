"use client";

import AirBnbLogo from "@/components/brands/AirBnb";
import AmazonLogo from "@/components/brands/Amazon";
import GoogleLogo from "@/components/brands/Google";
import HubSpotLogo from "@/components/brands/HubSpot";
import ZendeskLogo from "@/components/brands/Zendesk";
import KaplanLogo from "@/components/brands/Kaplan";

export default function ClientsDefault() {
    return (
        <section className="relative">
            <div className="max-w-7xl mx-auto px-4 lg:px-8 py-16 lg:py-24">

                {/* Title */}
                <h2 data-animation="fadeInUp" className="text-center text-2xl lg:text-3xl tracking-tight font-semibold mb-12">
                    Trusted by <span className="text-primary underline">2000+</span> companies across the globe
                </h2>

                {/* Brands */}
                <div className="flex flex-wrap items-center justify-center gap-12">
                    <div data-animation="fadeInUp" data-delay="0.15">
                        <AirBnbLogo className="h-8 text-zinc-700 dark:text-zinc-300" />
                    </div>
                    <div data-animation="fadeInUp" data-delay="0.30">
                        <AmazonLogo className="h-8 text-zinc-700 dark:text-zinc-300" />
                    </div>
                    <div data-animation="fadeInUp" data-delay="0.45">
                        <GoogleLogo className="h-8 text-zinc-700 dark:text-zinc-300" />
                    </div>
                    <div data-animation="fadeInUp" data-delay="0.60">
                        <HubSpotLogo className="h-8 text-zinc-700 dark:text-zinc-300" />
                    </div>
                    <div data-animation="fadeInUp" data-delay="0.75">
                        <ZendeskLogo className="h-8 text-zinc-700 dark:text-zinc-300" />
                    </div>
                    <div data-animation="fadeInUp" data-delay="1.0">
                        <KaplanLogo className="h-8 text-zinc-700 dark:text-zinc-300" />
                    </div>
                </div>

            </div>
        </section>
    );
}