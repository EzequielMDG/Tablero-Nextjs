'use client'

import TeamCardUI from '@/components/ui/TeamCardUI'
import Badge from '../ui/Badge'

const content = {
  subtitle: 'Meet the Team',
  title: 'Our Leadership',
  description:
    'Our talented team brings together creativity, technology, and strategy to build exceptional digital experiences.',
}

const team = [
  {
    name: 'James Carter',
    position: 'Lead developer',
    image: '/images/team/4.jpg',
    socials: {
      x: '#',
      instagram: '#',
    },
  },
  {
    name: 'William Turner',
    position: 'Marketing strategist',
    image: '/images/team/2.jpg',
    socials: {
      x: '#',
      linkedin: '#',
    },
  },
  {
    name: 'Emma Wilson',
    position: 'UI/UX designer',
    image: '/images/team/1.jpg',
    socials: {
      x: '#',
      instagram: '#',
      linkedin: '#',
    },
  },
  {
    name: 'Olivia Brown',
    position: 'Project manager',
    image: '/images/team/3.jpg',
    socials: {
      x: '#',
      instagram: '#',
      linkedin: '#',
    },
  },
]

export default function OurTeamDefault() {
  return (
    <section className="relative">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-16 lg:py-24">
        
        {/* Header */}
        <div className="max-w-xl mb-12" data-animation="fadeInLeft" data-delay="0.15">
          <Badge className="mb-5">
            {content.subtitle}
          </Badge>

          <h2 className="text-4xl lg:text-5xl font-semibold tracking-tight mb-4">
            {content.title}
          </h2>

          <p className="dark:text-zinc-300 text-lg">
            {content.description}
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <TeamCardUI key={index} {...member} delay={(index + 1) * 0.15}/>
          ))}
        </div>

      </div>
    </section>
  )
}