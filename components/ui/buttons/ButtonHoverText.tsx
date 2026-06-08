"use client";

import Link from "next/link";
import { ArrowUpRightIcon } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

interface ButtonHoverTextProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  href?: string;
  size?: "small" | "default" | "large";
  className?: string;
}

export default function ButtonHoverText({
  children,
  href,
  size = "default",
  className,...props
}: ButtonHoverTextProps) {
  const sizeClasses = {
   small: "px-3 py-2 text-sm rounded-md",
    default: "px-4 py-3 text-base/6 rounded-lg",
    large: "px-5 py-4 text-lg rounded-xl",
  };

  const classes = cn(
    "inline-flex items-center capitalize justify-center font-medium relative overflow-hidden group transition-all duration-300 ease-[cubic-bezier(.15,.7,.78,1)]",
    sizeClasses[size],
    className
  );

  const content = (
    <span className="relative text-base/6 block overflow-hidden">
      <span
        className="flex items-center gap-2 transition-all duration-300
        ease-[cubic-bezier(.15,.7,.78,1)]
        group-hover:-translate-y-full group-hover:opacity-0"
      >
        {children}
        <ArrowUpRightIcon size={16} />
      </span>

      <span
        className="absolute w-full h-full inset-0 flex items-center justify-center gap-1
        opacity-0 translate-y-full transition-all duration-300
        ease-[cubic-bezier(.15,.7,.78,1)]
        group-hover:translate-y-0 group-hover:opacity-100"
      >
        {children}
        <ArrowUpRightIcon size={16} />
      </span>
    </span>
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }
  return <button className={classes} {...props}>{content}</button>;
}