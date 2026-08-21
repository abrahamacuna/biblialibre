"use client";

import { useState } from "react";
import { RESOURCES, RESOURCE_FILTERS } from "@/lib/site-data";

export function ResourcesPanel({ chapter }: { chapter: number }) {
  const [filter, setFilter] = useState("All");
  const [q, setQ] = useState("");

  const groups = RESOURCES.filter(
    (g) =>
      filter === "All" ||
      g.group.toLowerCase().includes(filter.toLowerCase()) ||
      filter === "Suggested Resources",
  ).map((g) => ({
    ...g,
    items: g.items.filter((i) =>
      i.title.toLowerCase().includes(q.toLowerCase()),
    ),
  }));

  const count = groups.reduce((n, g) => n + g.items.length, 0);

  return (
    <div className="bg-container">
      <div className="border-x border-b border-[#e4dfdb] px-4 py-5">
        <p className="text-[15px]">
          Resources for <strong>Génesis {chapter}</strong>
        </p>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Find resource"
          className="mt-3 h-[40px] w-full rounded-[3px] border border-[#b9b3ae] px-3 text-[15px] outline-none focus:border-[var(--bg-maroon)]"
        />
        <div className="scrollbar-none mt-3 flex gap-2 overflow-x-auto pb-1">
          {RESOURCE_FILTERS.map((f) => (
            <button
              key={f.label}
              type="button"
              onClick={() => setFilter(f.label)}
              className={`flex shrink-0 items-center gap-2 rounded-full border px-3 py-[6px] text-[13px] transition-colors ${
                filter === f.label
                  ? "border-[var(--bg-maroon)] bg-[var(--bg-maroon)] text-white"
                  : "border-[#ddd8d4] text-[var(--bg-ink)] hover:border-[var(--bg-maroon)]"
              }`}
            >
              <img
                src={f.icon}
                alt=""
                className={`h-4 w-4 ${filter === f.label ? "invert" : ""}`}
              />
              {f.label}
            </button>
          ))}
        </div>
        <p className="mt-4 text-[13px] text-[#7b8488]">{count} results</p>

        {groups.map((g) =>
          g.items.length ? (
            <div key={g.group} className="mt-5">
              <h4 className="mb-3 text-[14px] font-bold">{g.group}</h4>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                {g.items.map((i) => (
                  <div
                    key={i.title}
                    className="flex gap-3 rounded border border-[#eae6e3] p-3 transition-shadow hover:shadow-md"
                  >
                    <img
                      src={i.img}
                      alt={i.title}
                      className="h-[74px] w-[54px] shrink-0 object-contain"
                    />
                    <div className="min-w-0">
                      <p className="line-clamp-3 text-[12.5px] leading-tight">
                        {i.title}
                      </p>
                      <span className="mt-2 inline-block text-[12.5px] font-semibold text-[var(--bg-maroon)]">
                        View
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : null,
        )}
      </div>
    </div>
  );
}

export function HebrewGreekPanel() {
  return (
    <div className="bg-container">
      <div className="border-x border-b border-[#e4dfdb] px-4 py-10 text-center">
        <p className="mx-auto max-w-[520px] text-[15px] leading-relaxed">
          Hebrew and Greek study tools — including interlinears, lexicons and
          word studies — are available for this passage with{" "}
          <strong>Bible Gateway Plus</strong>.
        </p>
        <button
          type="button"
          className="mt-5 rounded-[3px] border border-[var(--bg-maroon)] px-5 py-2 text-[14px] text-[var(--bg-maroon)] transition-colors hover:bg-[var(--bg-maroon)] hover:text-white"
        >
          Start 7-day free trial
        </button>
      </div>
    </div>
  );
}

export function YourContentPanel() {
  return (
    <div className="bg-container">
      <div className="border-x border-b border-[#e4dfdb] px-4 py-10 text-center">
        <p className="mx-auto max-w-[520px] text-[15px] leading-relaxed">
          Your notes, highlights, bookmarks and reading history appear here.
          Log in to your Bible Gateway account to keep your content in sync
          across devices.
        </p>
        <button
          type="button"
          className="mt-5 rounded-[3px] bg-[var(--bg-maroon)] px-5 py-2 text-[14px] text-white transition-colors hover:bg-[var(--bg-maroon-dark)]"
        >
          Log In / Sign Up
        </button>
      </div>
    </div>
  );
}
