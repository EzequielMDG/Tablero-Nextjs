"use client";

import Link from "next/link";
import { ArrowUpRightIcon } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

interface ButtonHoverArrowProps extends React.ButtonHTMLAttributes<HTMLButtonElement>{
  children: React.ReactNode;
  size?: "small" | "default" | "large";
  className?: string;
  href?: string;
}

export default function ButtonHoverArrow({
  children,
  size = "default",
  className,
  href,...props
}: ButtonHoverArrowProps) {
  const sizeClasses = {
   small: "px-4 py-2 text-sm rounded-md",
    default: "px-5 py-3 text-base rounded-lg",
    large: "px-6 py-4 text-lg rounded-xl",
  };

  const classes = cn(
    "inline-flex capitalize items-center justify-center font-medium relative overflow-hidden group transition-all duration-200",
    sizeClasses[size],
    className
  );

  const content = (
    <>
      <span
        className="flex items-center justify-center transition-all duration-300
        ease-[cubic-bezier(0.21,0.6,0.35,1)] -ms-4
        group-hover:translate-x-6"
      >
        {children}
      </span>

      <span
        className="size-4 flex items-center justify-center transition-all duration-300
        ease-[cubic-bezier(0.21,0.6,0.35,1)] ms-2
        group-hover:translate-x-4 group-hover:opacity-0 delay-100 group-hover:delay-0"
      >
        <ArrowUpRightIcon size={20} />
      </span>

      <span
        className="size-4 flex items-center justify-center transition-all duration-300
        ease-[cubic-bezier(0.21,0.6,0.35,1)] -order-1 -translate-x-4 opacity-0
        group-hover:-translate-x-0 group-hover:opacity-100 group-hover:delay-100"
      >
        <ArrowUpRightIcon size={20} />
      </span>
    </>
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