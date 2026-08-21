"use client";

import { useState } from "react";
import AlertBanners from "@/components/AlertBanners";
import {
  Newsletter,
  PlusPromo,
  Recommends,
  VersionInfo,
} from "@/components/BottomSections";
import PassageTabs, { type TabName } from "@/components/PassageTabs";
import PassageView, { type DisplayOptions } from "@/components/PassageView";
import SearchPanel from "@/components/SearchPanel";
import {
  HebrewGreekPanel,
  ResourcesPanel,
  YourContentPanel,
} from "@/components/SideContent";
import SiteFooter from "@/components/SiteFooter";
import TopNav from "@/components/TopNav";

export default function Home() {
  const [chapter, setChapter] = useState(1);
  const [query, setQuery] = useState("Génesis 1");
  const [version, setVersion] = useState("RVA");
  const [fontSize, setFontSize] = useState(17);
  const [tab, setTab] = useState<TabName>("Passage");
  const [options, setOptions] = useState<DisplayOptions>({
    verseNumbers: true,
    headings: true,
    crossRefs: true,
    footnotes: true,
  });

  function handleSearch(q: string) {
    setQuery(q);
    const match = q.match(/(\d+)\s*$/);
    if (match) {
      const n = Number(match[1]);
      if (n >= 1 && n <= 3) setChapter(n);
    }
  }

  function handleChapter(n: number) {
    setChapter(n);
    setQuery(`Génesis ${n}`);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  return (
    <div className="min-h-screen bg-white">
      <TopNav />
      <AlertBanners />

      {/* ad slot */}
      <div className="bg-[var(--bg-cream)]">
        <div className="bg-container flex h-[90px] items-center justify-center">
          <span className="text-[11px] uppercase tracking-[0.25em] text-[#c3bdb7]">
            Advertisement
          </span>
        </div>
      </div>

      <SearchPanel
        query={query}
        onSearch={handleSearch}
        version={version}
        onVersion={setVersion}
        fontSize={fontSize}
        onFontSize={setFontSize}
        chapter={chapter}
        onChapter={handleChapter}
      />

      <PassageTabs active={tab} onChange={setTab} />

      {tab === "Passage" ? (
        <PassageView
          chapter={chapter}
          version={version}
          fontSize={fontSize}
          options={options}
          onOptions={setOptions}
          onChapter={handleChapter}
        />
      ) : null}
      {tab === "Resources" ? <ResourcesPanel chapter={chapter} /> : null}
      {tab === "Hebrew/Greek" ? <HebrewGreekPanel /> : null}
      {tab === "Your Content" ? <YourContentPanel /> : null}

      <VersionInfo />
      <PlusPromo />
      <Recommends />
      <Newsletter />
      <SiteFooter />
    </div>
  );
}
