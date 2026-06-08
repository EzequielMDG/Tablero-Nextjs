import { ReactNode } from "react";
import clsx from "clsx";

type Size = "default" | "small" | "large";
type Position = "top" | "center";

interface ModalProps {
  id: string;
  size?: Size;
  position?: Position;
  className?: string;
  children: ReactNode;
}

export default function Modal({
  id,
  size = "default",
  position = "top",
  className,
  children,
}: ModalProps) {
  const sizeVariants = {
    small: "max-w-md",
    default: "max-w-[40rem]",
    large: "max-w-4xl",
  };

  const positionVariants = {
    top: "",
    center: "flex items-center",
  };

  return (
    <div
      id={id}
      role="dialog"
      tabIndex={-1}
      className="modal fade fixed w-full h-full left-0 top-0"
    >
      <div
        className={clsx(
          "modal-dialog relative p-4 min-h-[calc(100%-2rem)] pointer-events-none",
          positionVariants[position]
        )}
      >
        <div
          className={clsx(
            "modal-content relative mx-auto bg-white dark:bg-stone-900 overflow-hidden rounded-xl w-full pointer-events-auto",
            sizeVariants[size],
            className
          )}
        >
          {children}
        </div>
      </div>
    </div>
  );
}