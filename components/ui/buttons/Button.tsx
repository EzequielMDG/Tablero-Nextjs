    "use client";

import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  size?: "small" | "default" | "large";
  className?: string;
  href?: string;
}

export default function Button({
  children,
  size = "default",
  className,
  href,
  ...props
}: ButtonProps) {
  const sizeClasses = {
    small: "px-4 py-2 text-sm rounded-md",
    default: "px-5 py-3 text-base rounded-lg",
    large: "px-6 py-4 text-lg rounded-xl",
  };

  const classes = cn(
    "inline-flex capitalize items-center justify-center gap-2 font-medium transition-all group duration-300",
    sizeClasses[size],
    className
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}