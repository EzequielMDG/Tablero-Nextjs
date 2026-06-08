"use client"

import PageHeader from "@/components/page-header/PageHeader"

export default function ComponentModals() {
    return (
        <>
            <PageHeader
                title="Animations"
                breadcrumbs={[
                    { label: "Home", href: "/" },
                    { label: "Components" },
                    { label: "Animations" },
                ]}
            />
            <section className="relative overflow-hidden">
                <div className="max-w-4xl mx-auto py-16 lg:py-24">
                    <div className="flex flex-col gap-12">
                        <div data-animation="fadeInUp" data-delay="0.15" className="h-48 lg:h-64 rounded-2xl bg-primary-subtle text-primary text-3xl font-semibold flex items-center justify-center">
                            fadeInUp
                        </div>
                         <div data-animation="fadeInDown" data-delay="0.15" className="h-48 lg:h-64 rounded-2xl bg-primary-subtle text-primary text-3xl font-semibold flex items-center justify-center">
                            fadeInDown
                        </div>
                         <div data-animation="fadeInRight" data-delay="0.15" className="h-48 lg:h-64 rounded-2xl bg-primary-subtle text-primary text-3xl font-semibold flex items-center justify-center">
                            fadeInRight
                        </div>
                         <div data-animation="fadeInLeft" data-delay="0.15" className="h-48 lg:h-64 rounded-2xl bg-primary-subtle text-primary text-3xl font-semibold flex items-center justify-center">
                            fadeInLeft
                        </div>
                        <div data-animation="zoomIn" data-delay="0.15" className="h-48 lg:h-64 rounded-2xl bg-primary-subtle text-primary text-3xl font-semibold flex items-center justify-center">
                            zoomIn
                        </div>
                         <div data-animation="zoomOut" data-delay="0.15" className="h-48 lg:h-64 rounded-2xl bg-primary-subtle text-primary text-3xl font-semibold flex items-center justify-center">
                            zoomOut
                        </div>
                        <div className="h-48 lg:h-64 rounded-2xl bg-zinc-100 dark:bg-zinc-800 text-3xl font-semibold flex items-center justify-center">
                            <span className="block" data-text-split>Split text on scroll</span>
                        </div>
                         <div className="h-48 lg:h-64 rounded-2xl bg-zinc-100 dark:bg-zinc-800 text-3xl font-semibold flex flex-col items-center justify-center">
                            <span className="block mb-4">Count Up</span>
                            <span className="block text-6xl font-semibold" data-countup="21" data-suffix="M" data-prefix="$"></span>
                        </div>
                        <div className="h-48 lg:h-64 rounded-2xl bg-zinc-100 dark:bg-zinc-800 text-3xl font-semibold flex flex-col items-center justify-center">
                           I&apos;m <span className="block mb-4 text-5xl" data-type-text={'John Doe, Developer, Creative'}></span>
                           </div>
                           <div className="text-center">
                            <a href="https://gsap.com/" target="blank">Learn more about <span className="font-semibold text-primary">Gsap</span></a>
                           </div>
                    </div>
                </div>
            </section>
        </>
    )
}