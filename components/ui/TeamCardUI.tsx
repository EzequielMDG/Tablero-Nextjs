'use client'

import Image from 'next/image'
import Link from 'next/link'
import {
  XLogoIcon,
  InstagramLogoIcon,
  LinkedinLogoIcon,
} from '@phosphor-icons/react'

type SocialLinks = {
  x?: string
  instagram?: string
  linkedin?: string,
}

type TeamCardUIProps = {
  name: string
  position: string
  image: string
  socials: SocialLinks
  delay?:number
}

export default function TeamCardUI({
  name,
  position,
  image,
  socials,
  delay:delay
}: TeamCardUIProps) {
  return (
    <div className="group/card text-center" data-animation="fadeInUp" data-delay={delay}>
      
      {/* Image */}
      <div className="relative w-full h-[400px] lg:h-[340px] mb-5 overflow-hidden rounded-2xl">
        <Image
          src={image}
          alt={name}
          fill
          loading="eager"
          sizes="(max-width: 1280px) 100vw, 1280px"
          className="object-cover object-top transition-all duration-500 grayscale group-hover/card:grayscale-0"
        />
      </div>

      {/* Info */}
      <h3 className="text-xl font-semibold">
        {name}
      </h3>
      <p className="text-zinc-600 dark:text-zinc-300 mb-4">
        {position}
      </p>

      {/* Socials */}
      <div className="flex items-center justify-center gap-3">
        {socials.x && (
          <Link
            href={socials.x}
            className="hover:text-primary transition"
          >
            <XLogoIcon size={20} />
          </Link>
        )}

        {socials.instagram && (
          <Link
            href={socials.instagram}
            className="hover:text-primary transition"
          >
            <InstagramLogoIcon size={20} />
          </Link>
        )}

        {socials.linkedin && (
          <Link
            href={socials.linkedin}
            className="hover:text-primary transition"
          >
            <LinkedinLogoIcon size={20} />
          </Link>
        )}
      </div>
    </div>
  )
}