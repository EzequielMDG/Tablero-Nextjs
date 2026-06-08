"use client";

import { useEffect, useRef } from "react";
import { Project } from "@/lib/portfolio";
import PortfolioCard from "./PortfolioCard";
import type IsotopeType from "isotope-layout";

type Props = {
  projects: Project[];
  categories: string[];
  cols: 2 | 3 | 4;
};

export default function IsotopeFilter({ projects, categories, cols }: Props) {
  const gridRef = useRef<HTMLDivElement>(null);
  const isoRef = useRef<IsotopeType | null>(null);
  const activeRef = useRef<string>("All");
  const buttonRefs = useRef<Map<string, HTMLButtonElement>>(new Map());

  const colClass = {
    2: "lg:w-6/12",
    3: "lg:w-4/12",
    4: "lg:w-3/12",
  }[cols];

  // init isotope after mount
  useEffect(() => {
    if (!gridRef.current) return;

    let iso: IsotopeType;

    const init = async () => {
      const Isotope = (await import("isotope-layout")).default;
      iso = new Isotope(gridRef.current!, {
        itemSelector: ".portfolio-item",
        layoutMode: "fitRows",
        transitionDuration: "0.4s",
      });
      isoRef.current = iso;
    };

    init();

    return () => {
      iso?.destroy();
      isoRef.current = null;
    };
  }, []);

  // re-layout when cols change
  useEffect(() => {
    const t = setTimeout(() => {
      isoRef.current?.layout();
    }, 100);
    return () => clearTimeout(t);
  }, [cols]);

  const handleFilter = (category: string) => {
    if (!isoRef.current) return;

    // update active button styles manually — no state, no re-render
    buttonRefs.current.forEach((btn, key) => {
    btn.classList.toggle("active", key === category);
  });

    activeRef.current = category;

    isoRef.current.arrange({
      filter: category === "All" ? "*" : `[data-category="${category}"]`,
    });
  };

  return (
    <div>
      {/* filter buttons */}
      <div className="nav-filter gap-2 mb-10">
        {categories.map((cat) => (
            <button
                key={cat}
                ref={(el) => {
                if (el) buttonRefs.current.set(cat, el);
                }}
                onClick={() => handleFilter(cat)}
                className={`filter-link ${cat === "All" ? "active" : ""}`}
            >
                {cat}
            </button>
        ))}
      </div>

      {/* isotope grid */}
      <div ref={gridRef} className={`flex flex-wrap -mx-4`}>
        {projects.map((project) => (
          <div
            key={project.slug}
            className={`portfolio-item w-full ${colClass} px-4 mb-8`}
            data-category={project.category}
          >
            <PortfolioCard project={project} />
          </div>
        ))}
      </div>
    </div>
  );
}