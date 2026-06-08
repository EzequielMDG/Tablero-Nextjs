import Link from "next/link";

export default function ViewToggle({ current }: { current: "grid" | "list" }) {
  return (
    <div className="flex items-center gap-1 bg-white dark:bg-zinc-950 rounded-xl shadow-lg p-1">
      <Link
        href="/blog/grid"
        className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${
          current === "grid"
            ? "bg-primary text-white"
            : "text-zinc-400 dark:text-zinc-300 hover:text-primary"
        }`}
      >
        Grid
      </Link>
      <Link
        href="/blog/list"
        className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${
          current === "list"
            ? "bg-primary text-white"
            : "text-zinc-400 dark:text-zinc-300 hover:text-primary"
        }`}
      >
        List
      </Link>
    </div>
  );
}