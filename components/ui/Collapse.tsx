"use client";

import * as React from "react";
import { CaretUpIcon } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

interface CollapseProps {
  id: string;
  title: string;
  children: React.ReactNode;
  parentId?: string;
  defaultOpen?: boolean;
  className?: string;
}

export function Collapse({
  id,
  title,
  children,
  parentId,
  defaultOpen = false,
  className,
}: CollapseProps) {
  return (
    <div className={cn("collapse-item", className)}>
      {/* Trigger */}
      <button
        className="w-full collapse-button transition-colors duration-200 flex items-center justify-between py-3 text-left font-medium"
        data-bs-toggle="collapse"
        data-bs-target={`#${id}`}
        aria-expanded={defaultOpen}
        aria-controls={id}
      >
        <span className="text-xl font-semibold pe-4 flex-grow">{title}</span>
        <CaretUpIcon className="w-5 h-5 transition-transform duration-200 collapse-icon shrink-0" />
      </button>

      {/* Collapse Content */}
      <div
        id={id}
        className={`collapse ${defaultOpen ? "show" : ""}`}
        data-bs-parent={parentId ? `#${parentId}` : undefined}
      >
        <div className="pb-2">{children}</div>
      </div>
    </div>
  );
}

interface CollapseGroupProps {
  id: string;
  children: React.ReactNode;
  className?: string;
}

export function CollapseGroup({
  id,
  children,
  className,
}: CollapseGroupProps) {
  return (
    <div id={id} className={className}>
      {children}
    </div>
  );
}