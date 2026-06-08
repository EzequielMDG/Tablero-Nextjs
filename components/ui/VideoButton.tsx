"use client";

import { useEffect, useRef, useId } from "react";
import {
  injectGLightboxCSS,
  stripAriaHiddenAncestors,
  type GLightboxInstance,
  type GLightboxConstructor,
} from "./glightbox-utils";

type VideoButtonProps = {
  src: string;
  children: React.ReactNode;
  className?: string;
};

export default function VideoButton({
  src,
  children,
  className = "",
}: VideoButtonProps) {
  const anchorRef = useRef<HTMLAnchorElement>(null);
  const lightboxRef = useRef<GLightboxInstance | null>(null);
  const id = useId().replace(/:/g, "glb");

  useEffect(() => {
    injectGLightboxCSS();
    return () => {
      lightboxRef.current?.destroy();
      lightboxRef.current = null;
    };
  }, []);

  const createLightbox = async () => {
    const glightboxModule = await import("glightbox");
    const GLightbox = glightboxModule.default as unknown as GLightboxConstructor;

    const lb = GLightbox({
      selector: `[data-glightbox-id="${id}"]`,
      autoplayVideos: true,
      openEffect: "fade",
      closeEffect: "fade",
    });

    // On close — destroy fully so next open gets a clean instance
    lb.on("close", () => {
      lightboxRef.current?.destroy();
      lightboxRef.current = null;
    });

    return lb;
  };

  const handleClick = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();

    anchorRef.current?.blur();

    if (anchorRef.current) {
      stripAriaHiddenAncestors(anchorRef.current);
    }

    // Always destroy stale instance before creating fresh one
    if (lightboxRef.current) {
      lightboxRef.current.destroy();
      lightboxRef.current = null;
    }

    const lb = await createLightbox();
    lightboxRef.current = lb;
    lb.open();
  };

  return (
    <a
      ref={anchorRef}
      href={src}
      className={`glightbox ${className}`}
      data-glightbox="type: video"
      data-glightbox-id={id}
      onClick={handleClick}
      aria-label="Open video"
    >
      {children}
    </a>
  );
}