"use client";

type ProcessStep = {
    number: string;
    title: string;
    description: string;
};

export default function OurProcess() {
    const steps: ProcessStep[] = [
        {
            number: "1",
            title: "Research & Planning",
            description:
                "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
        },
        {
            number: "2",
            title: "Design & Development",
            description:
                "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
        },
        {
            number: "3",
            title: "Launch & Support",
            description:
                "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
        },
    ];

    return (
        <section className="relative bg-zinc-900 overflow-hidden">
            <div className="absolute -end-24 -top-24 transform size-96 rounded-full bg-primary/50 blur-3xl"></div>
            <div className="max-w-7xl mx-auto px-4 lg:px-8 py-16 lg:py-24 relative z-10">
                {/* Header */}
                <div className="max-w-xl mb-12">
                    <h2 data-animation="fadeInUp" className="text-4xl md:text-5xl font-semibold text-white">
                        Our Process
                    </h2>
                    <p data-animation="fadeInUp" data-delay="0.15" className="mt-4 text-white/85">
                        Simple, structured, and effective workflow to deliver results.
                    </p>
                </div>

                {/* Steps */}
                <div className="grid md:grid-cols-3 gap-10 lg:gap-16 relative">
                    {steps.map((step, index) => (
                        <div key={index} className="relative text-start"
                            data-animation="fadeInUp"
                            data-delay={(index * 0.15).toFixed(2)}>
                            {/* Top line (only for md+) */}
                            {index !== steps.length - 1 && (
                                <div className="hidden md:block absolute top-6 start-20 end-0 h-px bg-white/10 z-0"></div>
                            )}

                            {/* Number */}
                            <div className="relative z-10 flex items-center justify-center w-12 h-12 rounded-full bg-white/5 text-white font-semibold">
                                {step.number}
                            </div>

                            {/* Content */}
                            <div className="mt-6">
                                <h3 className="text-xl font-semibold text-white">
                                    {step.title}
                                </h3>
                                <p className="mt-3 text-white/85 leading-relaxed">
                                    {step.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}