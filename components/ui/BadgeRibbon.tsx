"use client";

import clsx from "clsx";

type RibbonPosition = "left" | "right";

interface BadgeRibbonProps {
  children: React.ReactNode;
  position?: RibbonPosition;
  className?: string;
}

export default function BadgeRibbon({
  children,
  position = "right",
  className,
}: BadgeRibbonProps) {
  const baseStyles =
    "absolute text-center text-white text-xs font-semibold w-32 h-8 flex items-center justify-center shadow-md tracking-wide bg-primary";

  const positions: Record<RibbonPosition, string> = {
    right: "-right-8 top-4 rotate-45",
    left: "-left-8 top-5 -rotate-45",
  };

  return (
    <span className={clsx(baseStyles, positions[position], className)}>
      {children}
    </span>
  );
}