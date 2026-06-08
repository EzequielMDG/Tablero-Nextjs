'use client'
import Badge from '@/components/ui/Badge'
import ButtonHoverArrow from '@/components/ui/buttons/ButtonHoverArrow'
import ServicesDefault from '@/components/services/ServicesDefault'

const content = {
  subtitle: 'Our Services',
  title: 'Solutions designed to grow your business',
  description:
    'We provide a full suite of digital services to help you scale faster, improve performance, and stay ahead in a competitive market.',
  cta: {
    label: 'Explore Services',
    href: '#',
  },
}


export default function FeatureIconServices() {
  return (
    <section className="relative">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-16 lg:py-24">
        <div className="flex flex-wrap -mx-4 items-start">
          
          {/* Left */}
          <div className="w-full lg:w-5/12 lg:pe-16 px-4 mb-10 lg:mb-0">
            <div className='mb-5' data-animation="fadeInUp" data-delay="0.15">
                <Badge>
              {content.subtitle}
            </Badge>
            </div>

            <h2 data-animation="fadeInUp" data-delay="0.30" className="text-4xl sm:text-5xl font-semibold tracking-tight mb-5">
              {content.title}
            </h2>
            <div data-animation="fadeInUp" data-delay="0.45">
                
            <p className="dark:text-zinc-300 mb-8 text-lg leading-relaxed">
              {content.description}
            </p>

            <ButtonHoverArrow
              href={content.cta.href}
              className="bg-primary hover:bg-primary-deep text-white"
            >
              {content.cta.label}
            </ButtonHoverArrow>
            </div>
          </div>

          {/* Right */}
          <div className="w-full lg:w-7/12 px-4 lg:ml-auto">
            <ServicesDefault/>
          </div>

        </div>
      </div>
    </section>
  )
}