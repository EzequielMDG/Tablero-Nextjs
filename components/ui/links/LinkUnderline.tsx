"use client";

import Link from "next/link";
import clsx from "clsx";

interface LinkUnderlineProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  target?: string;
  rel?: string;
}

export default function LinkUnderline({
  href,
  children,
  className,
  target,
  rel,
}: LinkUnderlineProps) {
  const classes = clsx(
    "link-underline",
    className
  );

  const isExternal = href.startsWith("http") || href.startsWith("#");

  if (isExternal) {
    return (
      <a href={href} className={classes} target={target} rel={rel}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}