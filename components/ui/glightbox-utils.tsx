export function injectGLightboxCSS() {
  if (document.querySelector("#glightbox-css")) return;
  const link = document.createElement("link");
  link.id = "glightbox-css";
  link.rel = "stylesheet";
  link.href = "https://cdn.jsdelivr.net/npm/glightbox@3.3.0/dist/css/glightbox.min.css";
  document.head.appendChild(link);
}

export function stripAriaHiddenAncestors(el: HTMLElement) {
  let node: HTMLElement | null = el.parentElement;
  while (node && node !== document.body) {
    if (node.getAttribute("aria-hidden") === "true") {
      node.removeAttribute("aria-hidden");
    }
    node = node.parentElement;
  }
}

export interface GLightboxInstance {
  open: () => void;
  destroy: () => void;
  on: (event: string, callback: () => void) => void;
}

export interface GLightboxConstructor {
  (options: Record<string, unknown>): GLightboxInstance;
}