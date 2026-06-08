import Link from "next/link";

export default function PortfolioViewToggle({ current }: { current: "2-cols" | "3-cols" | "4-cols" }) {
  const views = [
    { label: "2 Col", value: "2-cols" },
    { label: "3 Col", value: "3-cols" },
    { label: "4 Col", value: "4-cols" },
  ] as const;

  return (
    <div className="flex items-center gap-1 bg-white dark:bg-zinc-950 rounded-xl shadow-lg p-1">
      {views.map((v) => (
        <Link
          key={v.value}
          href={`/portfolio/${v.value}`}
          className={`px-3 py-1.5 rounded-xl text-sm transition-colors ${
            current === v.value
              ? "bg-zinc-900 text-white"
              : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
          }`}
        >
          {v.label}
        </Link>
      ))}
    </div>
  );
}