"use client";

import Image from "next/image";
import { Collapse, CollapseGroup } from "@/components/ui/Collapse";
import Badge from "../ui/Badge";

export default function CollapseFeatureImage() {
    return (
        <section className="relative">
            <div className="max-w-7xl mx-auto px-4 lg:px-8 py-16 lg:py-24">
                <div className="grid lg:grid-cols-2 gap-12 items-center">

                    {/* Left Content */}
                    <div data-animation="fadeInUp" data-delay="0.15" className="lg:pe-16">
                        <Badge className="mb-5">
                            Features
                        </Badge>

                        <h2 className="text-4xl lg:text-5xl font-semibold tracking-tight mb-7 lg:mb-9">
                            Powerful features to grow your business
                        </h2>

                        <CollapseGroup id="feature-collapse" className="flex flex-col gap-3">
                            <Collapse className="px-4 shadow-xl rounded-xl"
                                id="feature-1"
                                title="Smart analytics insights"
                                parentId="feature-collapse"
                                defaultOpen
                            >
                                <div className="pb-2">
                                    Dolor sit amet elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.

                                </div>
                            </Collapse>

                            <Collapse className="px-4 shadow-xl rounded-xl"
                                id="feature-2"
                                title="Seamless integrations"
                                parentId="feature-collapse"
                            >
                                <div className="pb-2">
                                    Ipsum dolor sit amet adipiscing elit eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
                                </div>
                            </Collapse>

                            <Collapse className="px-4 shadow-xl rounded-xl"
                                id="feature-3"
                                title="Advanced security"
                                parentId="feature-collapse"
                            >
                                <div className="pb-2">
                                    Lorem ipsum dolor adipiscing eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
                                </div>
                            </Collapse>
                        </CollapseGroup>
                    </div>

                    {/* Right Image */}
                    <div data-animation="fadeInUp" data-delay="0.30" className="relative w-full h-[400px] lg:h-[520px]">
                        <Image
                            src="/images/960x900/3.jpg"
                            alt="Features"
                            fill
                            sizes="(min-width: 1024px) 50vw, 100vw"
                            className="object-cover rounded-2xl"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}