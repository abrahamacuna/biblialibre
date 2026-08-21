"use client";

import { useEffect, useRef, useState } from "react";
import {
  FONT_SIZES,
  ICONS,
  NT_BOOKS,
  OT_BOOKS,
  VERSIONS,
} from "@/lib/site-data";

type Props = {
  query: string;
  onSearch: (q: string) => void;
  version: string;
  onVersion: (v: string) => void;
  fontSize: number;
  onFontSize: (n: number) => void;
  chapter: number;
  onChapter: (n: number) => void;
};

export default function SearchPanel({
  query,
  onSearch,
  version,
  onVersion,
  fontSize,
  onFontSize,
  chapter,
  onChapter,
}: Props) {
  const [value, setValue] = useState(query);
  const [booksOpen, setBooksOpen] = useState(false);
  const [fontOpen, setFontOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => setValue(query), [query]);

  useEffect(() => {
    function onDoc(e: MouseEvent) {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setBooksOpen(false);
        setFontOpen(false);
      }
    }
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  const activeVersion =
    VERSIONS.find((v) => v.id === version) ?? VERSIONS[0];

  return (
    <div ref={wrapRef} className="relative bg-white">
      <div className="bg-container pb-0 pt-4">
        {/* search input */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSearch(value);
          }}
          className="flex items-stretch gap-2"
        >
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            aria-label="Buscar pasaje"
            className="h-[46px] flex-1 rounded-[3px] border border-[#b9b3ae] px-3 text-[17px] text-[var(--bg-ink)] outline-none placeholder:text-[#9a9c9c] focus:border-[var(--bg-maroon)]"
            placeholder="Buscar palabra clave, frase o versículo"
          />
          <button
            type="submit"
            aria-label="Buscar"
            className="flex h-[46px] w-[62px] items-center justify-center rounded-[3px] bg-[var(--bg-maroon)] transition-colors hover:bg-[var(--bg-maroon-dark)]"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-[22px] w-[22px]"
              fill="none"
              stroke="#fff"
              strokeWidth="2.2"
              strokeLinecap="round"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-4.2-4.2" />
            </svg>
          </button>
        </form>

        {/* version select */}
        <div className="relative mt-2">
          <select
            value={version}
            onChange={(e) => onVersion(e.target.value)}
            aria-label="Versión de la Biblia"
            className="h-[44px] w-full appearance-none rounded-[3px] border border-[#b9b3ae] bg-white px-3 pr-10 text-[17px] text-[var(--bg-ink)] outline-none focus:border-[var(--bg-maroon)]"
          >
            {VERSIONS.map((v) => (
              <option key={v.id} value={v.id}>
                {v.label}
              </option>
            ))}
          </select>
          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[13px] text-[#6b7377]">
            ▼
          </span>
        </div>

        {/* book list + font size row */}
        <div className="mt-3 flex items-center justify-between border-b-2 border-[var(--bg-maroon)] pb-2">
          <button
            type="button"
            onClick={() => {
              setBooksOpen((v) => !v);
              setFontOpen(false);
            }}
            className="flex items-center gap-1 text-[15px] text-[var(--bg-ink)] hover:text-[var(--bg-maroon)]"
          >
            Bible Book List
            <span
              className={`text-[11px] transition-transform ${
                booksOpen ? "rotate-180" : ""
              }`}
            >
              ▼
            </span>
          </button>
          <button
            type="button"
            onClick={() => {
              setFontOpen((v) => !v);
              setBooksOpen(false);
            }}
            className="flex items-center gap-1 text-[15px] text-[var(--bg-ink)] hover:text-[var(--bg-maroon)]"
          >
            Font Size
            <span
              className={`text-[11px] transition-transform ${
                fontOpen ? "rotate-180" : ""
              }`}
            >
              ▼
            </span>
          </button>
        </div>
      </div>

      {/* Font size popover */}
      {fontOpen ? (
        <div className="bg-container">
          <div className="ml-auto mt-2 w-[240px] rounded border border-[#ddd8d4] bg-white p-3 shadow-lg">
            <p className="mb-2 text-[12px] uppercase tracking-wide text-[#7b8488]">
              Tamaño de letra
            </p>
            <div className="flex items-end justify-between gap-2">
              {FONT_SIZES.map((f) => (
                <button
                  key={f.value}
                  type="button"
                  onClick={() => onFontSize(f.value)}
                  title={f.name}
                  style={{ fontSize: f.value }}
                  className={`flex h-11 flex-1 items-center justify-center rounded border transition-colors ${
                    fontSize === f.value
                      ? "border-[var(--bg-maroon)] bg-[var(--bg-maroon)] text-white"
                      : "border-[#ddd8d4] text-[var(--bg-ink)] hover:border-[var(--bg-maroon)]"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : null}

      {/* Book list panel */}
      {booksOpen ? (
        <div className="bg-container">
          <div className="mt-2 rounded border border-[#ddd8d4] bg-[#faf8f7] p-4 shadow-lg">
            <p className="mb-2 text-[13px] font-bold uppercase tracking-wide text-[var(--bg-maroon)]">
              {activeVersion.label}
            </p>
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <p className="mb-2 text-[12px] font-semibold uppercase tracking-wide text-[#7b8488]">
                  Antiguo Testamento
                </p>
                <ul className="columns-2 gap-4 text-[13.5px]">
                  {OT_BOOKS.map((b) => (
                    <li key={b}>
                      <button
                        type="button"
                        onClick={() => {
                          if (b === "Génesis") {
                            onChapter(1);
                            onSearch("Génesis 1");
                          }
                          setBooksOpen(false);
                        }}
                        className={`block w-full py-[3px] text-left hover:text-[var(--bg-maroon)] ${
                          b === "Génesis"
                            ? "font-semibold text-[var(--bg-maroon)]"
                            : ""
                        }`}
                      >
                        {b}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="mb-2 text-[12px] font-semibold uppercase tracking-wide text-[#7b8488]">
                  Nuevo Testamento
                </p>
                <ul className="columns-2 gap-4 text-[13.5px]">
                  {NT_BOOKS.map((b) => (
                    <li key={b}>
                      <span className="block cursor-default py-[3px] text-[#9a9c9c]">
                        {b}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="mt-4 border-t border-[#e6e1dd] pt-3">
              <p className="mb-2 text-[12px] font-semibold uppercase tracking-wide text-[#7b8488]">
                Génesis — capítulos disponibles
              </p>
              <div className="flex flex-wrap gap-2">
                {[1, 2, 3].map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => {
                      onChapter(c);
                      onSearch(`Génesis ${c}`);
                      setBooksOpen(false);
                    }}
                    className={`h-9 w-9 rounded border text-[14px] transition-colors ${
                      chapter === c
                        ? "border-[var(--bg-maroon)] bg-[var(--bg-maroon)] text-white"
                        : "border-[#ddd8d4] bg-white hover:border-[var(--bg-maroon)]"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : null}

      <span className="hidden">{ICONS.search}</span>
    </div>
  );
}
