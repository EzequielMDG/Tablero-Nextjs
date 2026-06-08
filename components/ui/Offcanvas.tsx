import { ReactNode } from "react";
import clsx from "clsx";

type Size = "default" | "large";
type Position = "left" | "right";

interface OffcanvasProps {
  id: string;
  size?: Size;
  position?: Position;
  className?: string;
  children: ReactNode;
}

export default function Offcanvas({
  id,
  size = "default",
  position = "right",
  className,
  children,
}: OffcanvasProps) {
  const sizeVariants = {
    default: "w-72",
    large: "w-[90%] md:w-[80%]",
  };

  const positionVariants = {
    right: "end-0 ltr:translate-x-full rtl:-translate-x-full",
    left: "start-0 ltr:-translate-x-full rtl:translate-x-full",
  };

  return (
    <div
      id={id}
      tabIndex={-1}
      className={clsx(
        "offcanvas fixed top-0 h-full z-[1055] bg-white dark:bg-stone-900 shadow-sm transition-all",
        sizeVariants[size],
        positionVariants[position],
        className
      )}
    >
      {children}
    </div>
  );
}