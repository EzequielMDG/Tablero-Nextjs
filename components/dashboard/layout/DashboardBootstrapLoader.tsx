"use client";
import { useEffect } from "react";

export default function DashboardBootstrapLoader() {
  useEffect(() => {
    // Dark mode: restore persisted state
    if (localStorage.getItem("dashboard-dark")) {
      document.documentElement.classList.add("dark");
    }

    // Wire up toggle-mode buttons
    const toggleButtons = document.querySelectorAll<HTMLElement>(".toggle-mode");
    const handleToggle = () => {
      document.documentElement.classList.toggle("dark");
      if (document.documentElement.classList.contains("dark")) {
        localStorage.setItem("dashboard-dark", "1");
      } else {
        localStorage.removeItem("dashboard-dark");
      }
    };
    toggleButtons.forEach((btn) => btn.addEventListener("click", handleToggle));

    // Bootstrap JS: dropdowns, offcanvas, modals, collapse all auto-init via data-bs-*
    // We only need explicit init for tooltips and popovers
    import("bootstrap/dist/js/bootstrap.bundle.min.js").then((bootstrap) => {
      document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach((el) => {
        new bootstrap.Tooltip(el);
      });
      document.querySelectorAll('[data-bs-toggle="popover"]').forEach((el) => {
        new bootstrap.Popover(el);
      });
    });

    return () => {
      toggleButtons.forEach((btn) => btn.removeEventListener("click", handleToggle));
    };
  }, []);

  return null;
}
