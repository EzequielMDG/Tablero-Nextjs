'use client'
import Badge from '@/components/ui/Badge'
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


export default function FeatureIconServicesCenter() {
  return (
    <section className="relative">
      <div className="max-w-5xl mx-auto px-4 lg:px-8 py-16 lg:py-24">
        {/* Left */}
          <div className="mb-12 lg:mb-16 max-w-xl mx-auto text-center">
            <div className='mb-5'>
                <Badge variant='light'>
                    We love what we do
                </Badge>
            </div>
            <h2 data-animation="fadeInUp" data-delay="0.30" className="text-4xl sm:text-5xl font-semibold tracking-tight mb-5">
              {content.title}
            </h2>
            <div data-animation="fadeInUp" data-delay="0.45">
                
            <p className="dark:text-zinc-300 text-lg leading-relaxed">
              {content.description}
            </p>
            </div>
          </div>
         {/* Services */}
          <ServicesDefault/>
      </div>
    </section>
  )
}