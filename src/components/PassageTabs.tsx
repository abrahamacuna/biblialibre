"use client";

export const TABS = [
  "Passage",
  "Resources",
  "Hebrew/Greek",
  "Your Content",
] as const;

export type TabName = (typeof TABS)[number];

export default function PassageTabs({
  active,
  onChange,
}: {
  active: TabName;
  onChange: (t: TabName) => void;
}) {
  return (
    <div className="bg-container">
      <div className="relative flex items-stretch border-b border-[#e4dfdb]">
        <div className="scrollbar-none flex flex-1 items-stretch overflow-x-auto">
          {TABS.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => onChange(t)}
              className={`relative flex-1 whitespace-nowrap px-4 py-[14px] text-center text-[15px] transition-colors ${
                active === t
                  ? "font-semibold text-[var(--bg-maroon)]"
                  : "text-[var(--bg-ink)] hover:text-[var(--bg-maroon)]"
              }`}
            >
              {t}
              {active === t ? (
                <span className="absolute inset-x-3 bottom-0 block h-[3px] bg-[var(--bg-maroon)]" />
              ) : null}
            </button>
          ))}
        </div>
        <button
          type="button"
          aria-label="Más"
          onClick={() => {
            const i = TABS.indexOf(active);
            onChange(TABS[(i + 1) % TABS.length]);
          }}
          className="my-auto ml-2 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#c9c3bd] text-[var(--bg-ink)] transition-colors hover:border-[var(--bg-maroon)] hover:text-[var(--bg-maroon)]"
        >
          ›
        </button>
      </div>
    </div>
  );
}
