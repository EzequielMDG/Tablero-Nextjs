"use client";

import Link from "next/link";
import clsx from "clsx";
import { StarFourIcon } from "@phosphor-icons/react";

type CallToActionLinkProps = {
  text?: string;
  href?: string;
  className?: string;
};

export default function CallToActionLink({
  text = "Build stunning website today",
  href = "#!",
  className,
}: CallToActionLinkProps) {
  return (
    <section className={clsx("w-full", className)}>
      <Link
        href={href}
        className="
          group
          w-full
          flex items-center justify-center
          gap-2
          text-center
          px-6 py-6
          bg-primary hover:bg-primary-deep
          text-white
          text-lg md:text-xl font-semibold
          transition-all duration-300
        "
      >
        <span>{text}</span>

        <span className="flex items-center justify-center transition-transform duration-300 group-hover:scale-125">
          <StarFourIcon size={24} weight="fill"/>
        </span>
      </Link>
    </section>
  );
}