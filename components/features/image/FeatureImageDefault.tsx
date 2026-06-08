'use client'

import Image from 'next/image'
import ButtonHoverText from '@/components/ui/buttons/ButtonHoverText'
import Badge from '@/components/ui/Badge'

const features = [
    {
        subtitle: 'Powerful Features',
        title: 'Build modern websites faster with reusable components',
        description:
            'Scelerisque dignissim in leo at magna donec mi metus ipsum luctus nam elit sociis luctus et aliquam libero.',
        cta: {
            label: 'Get Started',
            href: '#',
        },
    },
]

export default function FeatureImageDefault() {
    return (
        <section className="relative bg-zinc-50 dark:bg-zinc-900">
            <div className="max-w-7xl mx-auto px-4 lg:px-8 py-16 lg:py-24">
                {features.map((item, index) => (
                    <div
                        key={index}
                        className="grid lg:grid-cols-2 gap-12 xl:px-12 items-center"
                    >
                        {/* Image */}
                        <div className='grid grid-cols-2 gap-4'>
                            <div>
                                <div className="relative w-full h-60 mb-4" data-animation="fadeInUp" data-delay="0.15">
                                    <Image
                                        src="/images/960x1140/1.jpg"
                                        alt={item.title}
                                        fill
                                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw"
                                        className="object-cover object-top rounded-2xl"
                                        priority
                                    />
                                </div>
                                <div className="relative w-full h-60" data-animation="fadeInUp" data-delay="0.30">
                                    <Image
                                        src="/images/960x1140/3.jpg"
                                        alt={item.title}
                                        fill
                                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw"
                                        className="object-cover object-center rounded-2xl"
                                        priority
                                    />
                                </div>
                            </div>
                            <div>
                                <div className="relative w-full h-80 mb-4" data-animation="fadeInUp" data-delay="0.15">
                                    <Image
                                        src="/images/960x1440/1.jpg"
                                        alt={item.title}
                                        fill
                                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw"
                                        className="object-cover object-center rounded-2xl"
                                        priority
                                    />
                                </div>
                                <div className="relative w-full h-40" data-animation="fadeInUp" data-delay="0.30">
                                    <Image
                                        src="/images/1200x600/1.jpg"
                                        alt={item.title}
                                        fill
                                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw"
                                        className="object-cover object-top rounded-2xl"
                                        priority
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Content */}
                        <div className="lg:ps-8" data-animation="fadeInUp" data-delay="0.30">
                            {/* Subtitle */}
                            <Badge className='mb-5'>
                                {item.subtitle}
                            </Badge>

                            {/* Title */}
                            <h2 className="text-4xl lg:text-5xl font-semibold tracking-tight mb-6">
                                {item.title}
                            </h2>

                            {/* Description */}
                            <p className="dark:text-zinc-300 text-lg mb-8 leading-relaxed">
                                {item.description}
                            </p>

                            {/* CTA */}
                            <ButtonHoverText
                                href={item.cta.href}
                                className="bg-primary hover:bg-primary-deep text-white"
                            >
                                {item.cta.label}
                            </ButtonHoverText>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}