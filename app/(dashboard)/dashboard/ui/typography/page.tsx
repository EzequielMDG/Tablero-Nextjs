import { Metadata } from "next";

export const metadata: Metadata = { title: "Typography" };

function UICard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="overflow-hidden bg-white dark:bg-gray-900 rounded-lg shadow-card border border-gray-200 dark:border-gray-900">
      <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-800">
        <h5 className="text-lg font-semibold">{title}</h5>
      </div>
      <div className="p-4">{children}</div>
    </div>
  );
}

const SIZES = [
  ["text-9xl", "9XL"], ["text-8xl", "8XL"], ["text-7xl", "7XL"], ["text-6xl", "6XL"],
  ["text-5xl", "5XL"], ["text-4xl", "4XL"], ["text-3xl", "3XL"], ["text-2xl", "2XL"],
  ["text-xl", "XL"], ["text-lg", "LG"], ["text-base", "Base"], ["text-sm", "SM"], ["text-xs", "XS"],
] as const;

export default function TypographyPage() {
  return (
    <div className="flex-1 bg-gray-50 dark:bg-black text-gray-700 dark:text-gray-300">
      <div className="px-4 lg:px-6 xl:px-12 py-4">
        <h4 className="text-2xl font-semibold">Typography</h4>
      </div>
      <div className="content px-4 lg:px-6 xl:px-12 pb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <div className="md:col-span-2">
            <UICard title="Font Sizing">
              <div className="space-y-2">
                {SIZES.map(([cls, label]) => (
                  <div key={cls} className="flex items-baseline gap-4">
                    <span className="w-12 text-xs text-gray-400 shrink-0">{label}</span>
                    <span className={cls}>The quick brown fox</span>
                  </div>
                ))}
              </div>
            </UICard>
          </div>

          <UICard title="Font Colors">
            <div className="space-y-2">
              {[
                ["text-primary-500", "Primary"],
                ["text-danger-500", "Danger"],
                ["text-warning-500", "Warning"],
                ["text-success-500", "Success"],
                ["text-info-500", "Info"],
                ["text-gray-900 dark:text-white", "Dark / Light"],
                ["text-gray-500", "Muted"],
              ].map(([cls, label]) => (
                <p key={label} className={cls}>{label} text — The quick brown fox jumps over the lazy dog.</p>
              ))}
            </div>
          </UICard>

          <UICard title="Inline Elements">
            <div className="space-y-3 text-sm">
              <p>Use <mark className="bg-warning-500/20 text-black dark:text-gray-100 inline-block px-1 rounded">mark tag</mark> to highlight text.</p>
              <p><del>This line of text is meant to be treated as deleted text.</del></p>
              <p><s>This line of text is meant to be treated as no longer accurate.</s></p>
              <p><ins>This line of text is meant to be treated as an addition to the document.</ins></p>
              <p><u>This line of text will render as underlined.</u></p>
              <p><small>This line of text is meant to be treated as fine print.</small></p>
              <p><strong>This line rendered as bold text.</strong></p>
              <p><em>This line rendered as italicized text.</em></p>
              <p>Press <kbd className="px-1.5 py-0.5 text-xs bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded">Ctrl</kbd> + <kbd className="px-1.5 py-0.5 text-xs bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded">C</kbd> to copy.</p>
            </div>
          </UICard>

          <UICard title="Headings">
            <div className="space-y-3">
              {[1,2,3,4,5,6].map((n) => {
                const sizes: Record<number, string> = { 1: "text-4xl", 2: "text-3xl", 3: "text-2xl", 4: "text-xl", 5: "text-lg", 6: "text-base" };
                return (
                  <div key={n} className={`${sizes[n]} font-semibold`}>
                    H{n} — The quick brown fox
                  </div>
                );
              })}
            </div>
          </UICard>

          <UICard title="Lists">
            <div className="grid grid-cols-3 gap-4 text-sm">
              <div>
                <p className="font-semibold mb-2">Disc</p>
                <ul className="list-disc pl-4 space-y-1">
                  <li>First item</li>
                  <li>Second item</li>
                  <li>Third item</li>
                </ul>
              </div>
              <div>
                <p className="font-semibold mb-2">Decimal</p>
                <ol className="list-decimal pl-4 space-y-1">
                  <li>First item</li>
                  <li>Second item</li>
                  <li>Third item</li>
                </ol>
              </div>
              <div>
                <p className="font-semibold mb-2">Unstyled</p>
                <ul className="list-none space-y-1">
                  <li>First item</li>
                  <li>Second item</li>
                  <li>Third item</li>
                </ul>
              </div>
            </div>
          </UICard>

          <div className="md:col-span-2">
            <UICard title="Blockquote & Code">
              <blockquote className="border-l-4 border-primary-500 pl-4 py-2 bg-primary-500/5 rounded-r-lg mb-4">
                <p className="italic text-gray-600 dark:text-gray-400">&ldquo;Design is not just what it looks like and feels like. Design is how it works.&rdquo;</p>
                <footer className="text-sm text-gray-400 mt-1">— Steve Jobs</footer>
              </blockquote>
              <div className="flex flex-wrap gap-3">
                <code className="px-2 py-1 bg-gray-100 dark:bg-gray-800 text-danger-500 rounded text-sm font-mono">const greeting = &quot;Hello&quot;;</code>
                <pre className="px-3 py-2 bg-gray-100 dark:bg-gray-800 rounded text-sm font-mono overflow-x-auto w-full">{`function hello() {
  return "Hello, World!";
}`}</pre>
              </div>
            </UICard>
          </div>

        </div>
      </div>
    </div>
  );
}
