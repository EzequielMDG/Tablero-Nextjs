"use client";

import Image from "next/image";
import {
    RocketLaunchIcon,
    ShieldCheckIcon,
    LightningIcon,
    CurrencyDollarSimpleIcon,
    StarFourIcon,
} from "@phosphor-icons/react";
import ButtonHoverText from "@/components/ui/buttons/ButtonHoverText";
import Badge from "@/components/ui/Badge";

export default function FeatureImageAbout2() {
    return (
        <section className="relative">
            <div className="max-w-7xl mx-auto px-4 lg:px-8 py-16 lg:py-24">

                {/*Top Row */}
                <div className="flex flex-wrap justify-between items-end -mx-4 mb-16">

                    {/* Left */}
                    <div data-animation="fadeInUp" data-delay="0.15" className="w-full md:w-8/12 px-4">
                        <Badge className="gap-1 mb-4">
                <StarFourIcon weight="fill" size={14} />
                About Company
              </Badge>


                        <h2 className="text-4xl lg:text-5xl font-semibold tracking-tight">
                            We create impactful digital experiences for modern businesses
                        </h2>
                    </div>

                    {/* Right */}
                    <div data-animation="fadeInUp" data-delay="0.30" className="w-full md:w-4/12 md:text-end px-4 mt-6 md:mt-0">
                       {/*CTA */}
                        <ButtonHoverText size="default" href="/pages/about" className="bg-primary text-white hover:bg-primary-deep">
                            Learn More
                        </ButtonHoverText>
                    </div>
                </div>

                {/* Bottom Row */}
                <div className="flex flex-wrap -mx-4 items-center">

                    {/* Left Image */}
                    <div className="w-full lg:w-5/12 px-4 mb-10 lg:mb-0">
                        <div data-animation="fadeInUp" data-delay="0.15" className="relative">
                            <Image src="/images/960x900/1.jpg"
                                alt="productivity"
                                width={960}
                                height={900}
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw"
                                className="w-full h-auto rounded-2xl relative"
                            />
                        </div>
                    </div>

                    {/* Right Content */}
                    <div data-animation="fadeInUp" data-delay="0.30" className="w-full lg:w-7/12 lg:ps-24 xl:pe-16 px-4">
                     <p className="text-lg dark:text-zinc-300 leading-relaxed mb-9 lg:mb-12">
                            Our team blends strategy, design, and technology to build products
                            that not only look great but also perform exceptionally. We focus
                            on delivering scalable and user-centric solutions tailored to your
                            business needs.
                        </p>
                        {/*Feature Icons Grid */}
                        <div className="grid grid-cols-2 gap-8">

                            <div className="flex items-start gap-5">
                                <RocketLaunchIcon size={28} weight="light" className="text-primary mt-2" />
                                <div>
                                    <h4 className="font-semibold text-4xl mb-2" data-countup="12" data-suffix="+"></h4>
                                    <p className="text-zinc-700 dark:text-zinc-300">
                                        Years of experience
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-5">
                                <ShieldCheckIcon size={28} weight="light" className="text-primary mt-2" />
                                <div>
                                    <h4 className="font-semibold text-4xl mb-2" data-countup="99" data-suffix="+"></h4>
                                    <p className="text-zinc-700 dark:text-zinc-300">
                                        Projects done
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-5">
                                <LightningIcon size={28} weight="light" className="text-primary mt-2" />
                                <div>
                                    <h4 className="font-semibold text-4xl mb-2" data-countup="24" data-suffix="M"></h4>
                                    <p className="text-zinc-700 dark:text-zinc-300">
                                        Lines of Code
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-5">
                                <CurrencyDollarSimpleIcon weight="light" size={28} className="text-primary mt-2" />
                                <div>
                                    <h4 className="font-semibold text-4xl mb-2" data-countup="450" data-suffix="K"></h4>
                                    <p className="text-zinc-700 dark:text-zinc-300">
                                        Revenue generated
                                    </p>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}