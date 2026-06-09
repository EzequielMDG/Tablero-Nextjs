"use client";
import { useEffect, useRef } from "react";

function TomSelectField({ multiple, size, options, defaultValue }: {
  multiple?: boolean;
  size?: "sm" | "lg";
  options: { value: string; label: string }[];
  defaultValue?: string | string[];
}) {
  const ref = useRef<HTMLSelectElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    let ts: any;
    import("tom-select").then(({ default: TomSelect }) => {
      ts = new TomSelect(ref.current!, { plugins: multiple ? ["remove_button"] : [] });
    });
    return () => ts?.destroy();
  }, [multiple]);

  return (
    <select
      ref={ref}
      multiple={multiple}
      className={`tom-select${size === "sm" ? " tom-select-sm" : size === "lg" ? " tom-select-lg" : ""} w-full`}
      defaultValue={defaultValue}
    >
      {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
    </select>
  );
}

function UICard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="overflow-hidden bg-white dark:bg-gray-900 rounded-lg shadow-card border border-gray-200 dark:border-gray-900">
      <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-800">
        <h5 className="text-lg font-semibold">{title}</h5>
      </div>
      <div className="p-4 flex flex-col gap-4">{children}</div>
    </div>
  );
}

const FRAMEWORK_OPTS = [
  { value: "", label: "Select a framework..." },
  { value: "react", label: "React" },
  { value: "vue", label: "Vue.js" },
  { value: "angular", label: "Angular" },
  { value: "svelte", label: "Svelte" },
  { value: "nextjs", label: "Next.js" },
  { value: "nuxt", label: "Nuxt.js" },
];

const SKILLS_OPTS = [
  { value: "bootstrap", label: "Bootstrap" },
  { value: "tailwind", label: "TailwindCSS" },
  { value: "alpine", label: "Alpine JS" },
  { value: "react", label: "ReactJs" },
  { value: "vue", label: "VueJs" },
  { value: "angular", label: "Angular" },
  { value: "python", label: "Python" },
  { value: "sass", label: "Sass" },
  { value: "js", label: "Javascript" },
];

export default function TomSelectPage() {
  return (
    <div className="flex-1 bg-gray-50 dark:bg-black text-gray-700 dark:text-gray-300">
      <div className="px-4 lg:px-6 xl:px-12 py-4">
        <h4 className="text-2xl font-semibold">Tom Select</h4>
      </div>
      <div className="content px-4 lg:px-6 xl:px-12 pb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <UICard title="Single Select — Sizes">
            <div>
              <label className="form-label">Small</label>
              <TomSelectField size="sm" options={FRAMEWORK_OPTS} />
            </div>
            <div>
              <label className="form-label">Default</label>
              <TomSelectField options={FRAMEWORK_OPTS} defaultValue="react" />
            </div>
            <div>
              <label className="form-label">Large</label>
              <TomSelectField size="lg" options={FRAMEWORK_OPTS} />
            </div>
          </UICard>

          <UICard title="Multi Select">
            <div>
              <label className="form-label">Skills (with remove button)</label>
              <TomSelectField multiple options={SKILLS_OPTS} defaultValue={["bootstrap", "alpine"]} />
            </div>
            <div>
              <label className="form-label">Frameworks</label>
              <TomSelectField multiple options={FRAMEWORK_OPTS.slice(1)} defaultValue={["react", "nextjs"]} />
            </div>
          </UICard>

        </div>
      </div>
    </div>
  );
}
