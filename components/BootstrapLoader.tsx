"use client";
import { useEffect } from "react";

export default function BootstrapLoader() {
  useEffect(() => {
    // Dynamically import bootstrap bundle (includes Popper)
    import("bootstrap/dist/js/bootstrap.bundle.min.js").then((bootstrap) => {
      // Activate all tooltips
      const tooltipTriggerList = Array.from(
        document.querySelectorAll('[data-bs-toggle="tooltip"]')
      );
      tooltipTriggerList.forEach((tooltipEl) => {
        new bootstrap.Tooltip(tooltipEl);
      });

      // Activate all popovers
      const popoverTriggerList = Array.from(
        document.querySelectorAll('[data-bs-toggle="popover"]')
      );
      popoverTriggerList.forEach((popoverEl) => {
        new bootstrap.Popover(popoverEl);
      });
    });
  }, []);

  return null;
}