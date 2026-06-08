'use client'

import Badge from '@/components/ui/Badge'
import Image from 'next/image'
import VideoButton from '../ui/VideoButton'
import { PlayIcon } from '@phosphor-icons/react'

const content = {
  badge: 'About Company',
  title: 'Who we are',
  description:
    'We are a team of passionate professionals dedicated to building high-quality digital products. Our focus is on delivering scalable, user-friendly, and performance-driven solutions that help businesses grow and succeed in a competitive landscape.',
}

const images = [
  '/images/960x1140/1.jpg',
  '/images/1200x600/1.jpg',
  '/images/team/1.jpg',
  '/images/960x1440/1.jpg',
]

export default function HeroAbout() {
  return (
    <section className="relative pt-12 bg-zinc-950 has-first-dark">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-16 lg:py-24">

        {/* Top Row */}
        <div className="flex flex-wrap -mx-4 items-start mb-12 lg:mb-20">

          {/* Left */}
          <div className="w-full lg:w-6/12 px-4 mb-6 lg:mb-0">
            <Badge className="mb-5">
              {content.badge}
            </Badge>

            <h1 className="text-5xl lg:text-6xl font-semibold tracking-tight text-white">
              {content.title}
            </h1>
          </div>

          {/* Right */}
          <div className="w-full lg:w-6/12 px-4">
            <p className="text-zinc-300 leading-relaxed text-lg lg:text-xl max-w-xl lg:ml-auto">
              {content.description}
            </p>
          </div>
        </div>

        {/* Bottom Row - Images */}
        <div className="grid grid-cols-3 max-w-5xl mx-auto gap-4 xl:gap-16">

          {/* Col 1 */}
           <div data-animation="fadeInUp" data-delay="0.30" className="relative h-[290px] xl:-rotate-10 mt-auto overflow-hidden rounded-2xl group">
            <Image
              src={images[2]}
              alt="About image 3"
              fill loading="eager"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw"
              className="object-cover"
            />
          </div>

          {/* Col 2 */}
        
           <div data-animation="fadeInUp" data-delay="0.15" className="relative h-[380px] overflow-hidden rounded-2xl group">
            <Image
              src={images[1]}
              alt="About image 2"
              fill loading="eager"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw"
              className="object-cover"
            />
            <VideoButton src="https://vimeo.com/167338879"
              className="flex items-center justify-center transition-all duration-300 gap-2 text-sm text-zinc-900 size-16 bg-white hover:bg-primary hover:text-white rounded-full px-4 py-2 absolute bottom-8 end-8 shadow-lg">
              <PlayIcon size={24} weight="fill" />
            </VideoButton>
          </div>

          {/* Col 3 */}
          <div data-animation="fadeInUp" data-delay="0.45" className="relative h-[360px] xl:rotate-10 mt-auto overflow-hidden rounded-2xl group">
            <Image
              src={images[3]}
              alt="About image 4"
              fill loading="eager"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw"
              className="object-cover"
            />
          </div>

        </div>

      </div>
    </section>
  )
}