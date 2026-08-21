"use client";

import { useEffect, useRef, useState } from "react";
import { CROSS_REFS, chapters } from "@/lib/bible-data";
import { VERSIONS } from "@/lib/site-data";

export type DisplayOptions = {
  verseNumbers: boolean;
  headings: boolean;
  crossRefs: boolean;
  footnotes: boolean;
};

type Props = {
  chapter: number;
  version: string;
  fontSize: number;
  options: DisplayOptions;
  onOptions: (o: DisplayOptions) => void;
  onChapter: (n: number) => void;
};

function ToolbarIcon({
  label,
  onClick,
  active,
  children,
}: {
  label: string;
  onClick?: () => void;
  active?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      onClick={onClick}
      className={`icon-btn ${active ? "bg-[rgba(150,40,12,0.12)]" : ""}`}
    >
      {children}
    </button>
  );
}

export default function PassageView({
  chapter,
  version,
  fontSize,
  options,
  onOptions,
  onChapter,
}: Props) {
  const data = chapters[chapter] ?? chapters[1];
  const refs = CROSS_REFS[chapter] ?? {};
  const [optionsOpen, setOptionsOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [chapterMenu, setChapterMenu] = useState(false);
  const [versionMenu, setVersionMenu] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onDoc(e: MouseEvent) {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        setOptionsOpen(false);
        setShareOpen(false);
        setChapterMenu(false);
        setVersionMenu(false);
      }
    }
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  const letters = Object.keys(refs)
    .map(Number)
    .sort((a, b) => a - b)
    .map((v, i) => ({ verse: v, letter: String.fromCharCode(65 + i) }));
  const letterFor = (v: number) =>
    letters.find((l) => l.verse === v)?.letter ?? null;

  const versionLabel =
    VERSIONS.find((v) => v.id === version)?.label ?? VERSIONS[0].label;
  const versionName = versionLabel.replace(/\s*\(.+\)$/, "");

  return (
    <div ref={panelRef} className="bg-container">
      <div className="border-x border-b border-[#e4dfdb]">
        {/* toolbar */}
        <div className="relative flex items-center gap-1 px-3 pt-3">
          <ToolbarIcon
            label="Añadir versión paralela"
            onClick={() => window.alert("Add a parallel version")}
          >
            <svg viewBox="0 0 24 24" className="h-[19px] w-[19px]" fill="none" stroke="#96280c" strokeWidth="1.7">
              <rect x="3" y="4" width="7.5" height="16" rx="1" />
              <rect x="13.5" y="4" width="7.5" height="16" rx="1" />
            </svg>
          </ToolbarIcon>
          <ToolbarIcon
            label="Compartir"
            active={shareOpen}
            onClick={() => setShareOpen((v) => !v)}
          >
            <svg viewBox="0 0 24 24" className="h-[19px] w-[19px]" fill="none" stroke="#2a3c44" strokeWidth="1.7" strokeLinecap="round">
              <path d="M14 4h6v6" />
              <path d="M20 4l-9 9" />
              <path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
            </svg>
          </ToolbarIcon>
          <ToolbarIcon label="Imprimir" onClick={() => window.print()}>
            <svg viewBox="0 0 24 24" className="h-[19px] w-[19px]" fill="none" stroke="#2a3c44" strokeWidth="1.7">
              <path d="M7 9V3h10v6" />
              <rect x="4" y="9" width="16" height="7" rx="1" />
              <rect x="7" y="15" width="10" height="6" />
            </svg>
          </ToolbarIcon>
          <ToolbarIcon
            label="Opciones de página"
            active={optionsOpen}
            onClick={() => setOptionsOpen((v) => !v)}
          >
            <svg viewBox="0 0 24 24" className="h-[19px] w-[19px]" fill="none" stroke="#2a3c44" strokeWidth="1.7">
              <circle cx="12" cy="12" r="3" />
              <path d="M12 2.5v3M12 18.5v3M21.5 12h-3M5.5 12h-3M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1M18.7 18.7l-2.1-2.1M7.4 7.4L5.3 5.3" />
            </svg>
          </ToolbarIcon>

          {shareOpen ? (
            <div className="absolute left-12 top-[52px] z-30 w-[210px] rounded border border-[#ddd8d4] bg-white py-2 shadow-lg">
              {["Facebook", "Twitter", "Email", "Copiar enlace"].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setShareOpen(false)}
                  className="block w-full px-4 py-2 text-left text-[14px] hover:bg-[#f6f2f0] hover:text-[var(--bg-maroon)]"
                >
                  {s}
                </button>
              ))}
            </div>
          ) : null}

          {optionsOpen ? (
            <div className="absolute left-3 top-[52px] z-30 w-[260px] rounded border border-[#ddd8d4] bg-white p-3 shadow-lg sm:left-24">
              <p className="mb-2 text-[12px] font-semibold uppercase tracking-wide text-[#7b8488]">
                Opciones de página
              </p>
              {(
                [
                  ["verseNumbers", "Números de versículo"],
                  ["headings", "Encabezados"],
                  ["crossRefs", "Referencias cruzadas"],
                  ["footnotes", "Notas al pie"],
                ] as [keyof DisplayOptions, string][]
              ).map(([key, label]) => (
                <label
                  key={key}
                  className="flex cursor-pointer items-center gap-2 py-[5px] text-[14px]"
                >
                  <input
                    type="checkbox"
                    checked={options[key]}
                    onChange={(e) =>
                      onOptions({ ...options, [key]: e.target.checked })
                    }
                    className="h-4 w-4 accent-[var(--bg-maroon)]"
                  />
                  {label}
                </label>
              ))}
            </div>
          ) : null}
        </div>

        {/* passage title row */}
        <div className="relative flex flex-wrap items-center gap-x-5 gap-y-1 px-4 pb-1 pt-3">
          <button
            type="button"
            onClick={() => {
              setChapterMenu((v) => !v);
              setVersionMenu(false);
            }}
            className="flex items-baseline gap-1 text-[19px] font-normal text-[var(--bg-ink)] hover:text-[var(--bg-maroon)]"
          >
            {data.book} {data.chapter}
            <span className="text-[11px]">▼</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setVersionMenu((v) => !v);
              setChapterMenu(false);
            }}
            className="flex items-baseline gap-1 text-[19px] font-normal text-[var(--bg-ink)] hover:text-[var(--bg-maroon)]"
          >
            {versionName}
            <span className="text-[11px]">▼</span>
          </button>

          {chapterMenu ? (
            <div className="absolute left-4 top-[46px] z-30 w-[190px] rounded border border-[#ddd8d4] bg-white py-2 shadow-lg">
              {[1, 2, 3].map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => {
                    onChapter(c);
                    setChapterMenu(false);
                  }}
                  className={`block w-full px-4 py-2 text-left text-[14px] hover:bg-[#f6f2f0] ${
                    c === chapter
                      ? "font-semibold text-[var(--bg-maroon)]"
                      : ""
                  }`}
                >
                  Génesis {c}
                </button>
              ))}
            </div>
          ) : null}

          {versionMenu ? (
            <div className="absolute left-4 top-[46px] z-30 w-[280px] rounded border border-[#ddd8d4] bg-white py-2 shadow-lg sm:left-40">
              {VERSIONS.map((v) => (
                <span
                  key={v.id}
                  className={`block px-4 py-2 text-[14px] ${
                    v.id === version
                      ? "font-semibold text-[var(--bg-maroon)]"
                      : "text-[#9a9c9c]"
                  }`}
                >
                  {v.label}
                </span>
              ))}
            </div>
          ) : null}
        </div>

        {/* passage body */}
        <div
          className="passage-text px-4 pb-8 pt-4"
          style={{ ["--passage-size" as string]: `${fontSize}px` }}
        >
          {options.headings ? (
            <h3 className="passage-heading">{data.title}</h3>
          ) : null}

          {data.paragraphs.map((para, pi) => (
            <div key={`p-${para.verses[0].n}`}>
              {options.headings && para.heading ? (
                <h3 className="passage-heading">{para.heading}</h3>
              ) : null}
              <p>
                {para.verses.map((v, vi) => {
                  const isFirst = pi === 0 && vi === 0;
                  const letter = letterFor(v.n);
                  return (
                    <span key={v.n} id={`v${v.n}`}>
                      {isFirst ? (
                        <span className="chapternum">{data.chapter}</span>
                      ) : options.verseNumbers ? (
                        <span className="versenum">{v.n}</span>
                      ) : null}
                      {v.text}
                      {options.crossRefs && letter ? (
                        <a
                          href={`#ref-${letter}`}
                          className="crossref"
                          title={`Ver referencia cruzada ${letter}`}
                        >
                          ({letter})
                        </a>
                      ) : null}{" "}
                    </span>
                  );
                })}
              </p>
            </div>
          ))}

          {options.crossRefs && letters.length > 0 ? (
            <div className="mt-8 border-t border-[#e4dfdb] pt-4">
              <h4 className="mb-2 text-[15px] font-bold">Cross references</h4>
              <ol className="list-none space-y-1 text-[13.5px]">
                {letters.map(({ verse, letter }) => (
                  <li key={letter} id={`ref-${letter}`}>
                    <a href={`#v${verse}`} className="link-red">
                      {data.book} {data.chapter}:{verse}
                    </a>{" "}
                    : <span className="link-red">{refs[verse]}</span>
                  </li>
                ))}
              </ol>
            </div>
          ) : null}
        </div>
      </div>

      {/* next chapter */}
      <div className="flex justify-end bg-[var(--bg-cream)] px-4 py-6">
        {chapter < 3 ? (
          <button
            type="button"
            onClick={() => onChapter(chapter + 1)}
            className="flex items-center gap-1 text-[15px] text-[var(--bg-maroon)] hover:underline"
          >
            Génesis {chapter + 1}
            <span className="text-[13px]">›</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onChapter(1)}
            className="flex items-center gap-1 text-[15px] text-[var(--bg-maroon)] hover:underline"
          >
            <span className="text-[13px]">‹</span>
            Génesis 1
          </button>
        )}
      </div>
    </div>
  );
}
