"use client";

import { useEffect, useState } from "react";
import { SunIcon, MoonIcon } from "@phosphor-icons/react";
export default function DarkMode() {
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem("theme") === "dark";
    if (saved) document.documentElement.classList.add("dark");
    const id = setTimeout(() => {
      setIsDark(saved);
      setMounted(true);
    }, 0);
    return () => clearTimeout(id);
  }, []);

  const toggle = () => {
    const next = !isDark;
    setIsDark(next);
    if (next) {
      document.documentElement.classList.add("dark");
      window.localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      window.localStorage.setItem("theme", "light");
    }
  };

  return (
    <button
      onClick={toggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="
        relative inline-flex items-center justify-center
        w-9 h-9 rounded-lg border border-zinc-700
         bg-zinc-900
         text-zinc-400
        shadow-sm
        transition-all duration-200
         hover:bg-zinc-800
         hover:text-zinc-100
        focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2
        focus-visible:outline-zinc-500
      "
    >
      {!mounted ? (
        <span className="w-[18px] h-[18px]" />
      ) : isDark ? (
        <SunIcon weight="regular" size={18} />
      ) : (
        <MoonIcon weight="regular" size={18} />
      )}
    </button>
  );
}