"use client";

import clsx from "clsx";
import Link from "next/link";

type BadgeVariant =
  | "primary"
  | "light"
  | "secondary"
  | "danger"
  | "warning"
  | "info"
  | "success"
  | "transparent";

interface BaseProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

interface LinkProps extends BaseProps {
  href: string;
}

interface SpanProps extends BaseProps {
  href?: undefined;
}

type BadgeProps = LinkProps | SpanProps;

export default function Badge({
  children,
  variant = "primary",
  className,
  href,
}: BadgeProps) {
  const baseStyles =
    "text-xs font-medium px-2.5 py-1.5 inline-flex items-center rounded-lg capitalize tracking-wide transition-colors";

  const variants: Record<BadgeVariant, string> = {
    primary:
      "bg-primary/10 text-primary dark:bg-primary/30",

    light:
      "bg-zinc-50 text-zinc-800 dark:bg-white/10 dark:text-white",
 secondary:
      "bg-zinc-700 text-white",
    danger:
      "bg-red-500/10 text-red-500",

    warning:
      "bg-orange-500/10 text-orange-500",

    info:
      "bg-cyan-500/10 text-cyan-500",

    success:
      "bg-green-500/10 text-green-500",

     transparent:
      "bg-white/2 text-current border border-white/20",
  };

  const classes = clsx(baseStyles, variants[variant], className);

  // 👉 If href exists → Link
  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  // 👉 Default → span
  return <span className={classes}>{children}</span>;
}