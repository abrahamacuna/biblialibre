"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { NavIcon } from "@/components/NavIcons";
import { ICONS, NAV_SECTIONS } from "@/lib/site-data";

export default function TopNav() {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>("Read");

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-50 bg-[var(--bg-maroon)] text-white">
        <div className="mx-auto flex h-[68px] w-full max-w-[1400px] items-center justify-between px-4">
          {/* mobile: hamburger */}
          <button
            type="button"
            aria-label="Menu"
            onClick={() => setOpen(true)}
            className="flex h-10 w-10 items-center justify-center rounded transition-opacity hover:opacity-75 xl:hidden"
          >
            <span className="flex flex-col gap-[5px]">
              <span className="block h-[2.5px] w-6 rounded-full bg-white" />
              <span className="block h-[2.5px] w-6 rounded-full bg-white" />
              <span className="block h-[2.5px] w-6 rounded-full bg-white" />
            </span>
          </button>

          <Link
            href="/"
            className="absolute left-1/2 -translate-x-1/2 xl:static xl:translate-x-0"
          >
            <img
              src={ICONS.logo}
              alt="Bible Gateway logo"
              className="h-[26px] w-auto xl:h-[30px]"
            />
          </Link>

          {/* desktop nav */}
          <nav className="hidden items-center gap-1 xl:flex">
            {NAV_SECTIONS.map((s) => (
              <div key={s.label} className="group relative">
                <button
                  type="button"
                  className="flex items-center gap-2 rounded px-3 py-2 text-left text-[13px] leading-[1.15] transition-colors hover:bg-white/10"
                >
                  <NavIcon name={s.icon} color="#ffffff" />
                  <span className="flex flex-col">
                    <span>{s.label}</span>
                    {s.sub ? (
                      <span className="font-semibold">{s.sub}</span>
                    ) : null}
                  </span>
                  {s.badge ? (
                    <span className="ml-1 rounded-sm bg-[var(--bg-yellow)] px-1.5 py-[2px] text-[9px] font-bold tracking-wide text-[#5a3b00]">
                      {s.badge}
                    </span>
                  ) : null}
                </button>
                {s.links.length > 0 ? (
                  <div className="invisible absolute left-0 top-full z-50 w-56 rounded-b border border-t-0 border-black/10 bg-white py-2 opacity-0 shadow-lg transition-all group-hover:visible group-hover:opacity-100">
                    {s.links.map((l) => (
                      <a
                        key={l.label}
                        href={l.href}
                        className="block px-4 py-2 text-[14px] text-[var(--bg-ink)] hover:bg-[#f4f1ef] hover:text-[var(--bg-maroon)]"
                      >
                        {l.label}
                      </a>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}
            <a
              href="#"
              className="ml-2 flex items-center gap-2 rounded px-3 py-2 text-[13px] transition-colors hover:bg-white/10"
            >
              <NavIcon
                name="account"
                color="#ffffff"
                className="h-[22px] w-[22px]"
              />
              <span>
                Log In/
                <br />
                Sign Up
              </span>
            </a>
          </nav>

          <button
            type="button"
            aria-label="Account"
            className="flex h-10 w-10 items-center justify-center rounded transition-opacity hover:opacity-75 xl:hidden"
          >
            <NavIcon
              name="account"
              color="#ffffff"
              className="h-[26px] w-[26px]"
            />
          </button>
        </div>
      </header>

      {/* Drawer */}
      <div
        className={`fixed inset-0 z-[60] transition-opacity duration-200 xl:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <button
          type="button"
          aria-label="Close menu"
          onClick={() => setOpen(false)}
          className="absolute inset-0 bg-black/50"
        />
        <aside
          className={`absolute left-0 top-0 flex h-full w-[86%] max-w-[360px] flex-col bg-white shadow-2xl transition-transform duration-300 ${
            open ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex h-[68px] shrink-0 items-center justify-between bg-[var(--bg-maroon)] px-4">
            <img src={ICONS.logo} alt="Bible Gateway" className="h-[24px]" />
            <button
              type="button"
              aria-label="Close"
              onClick={() => setOpen(false)}
              className="text-2xl leading-none text-white"
            >
              &times;
            </button>
          </div>
          <div className="flex-1 overflow-y-auto pb-10">
            {NAV_SECTIONS.map((s) => {
              const isOpen = expanded === s.label;
              return (
                <div key={s.label} className="border-b border-[#eae6e3]">
                  <button
                    type="button"
                    onClick={() => setExpanded(isOpen ? null : s.label)}
                    className="flex w-full items-center gap-3 px-5 py-4 text-left text-[15px] font-medium"
                  >
                    <NavIcon
                      name={s.icon}
                      color="#96280c"
                      className="h-5 w-5"
                    />
                    <span className="flex-1">
                      {s.label} {s.sub}
                    </span>
                    {s.links.length > 0 ? (
                      <span
                        className={`text-[11px] text-[var(--bg-maroon)] transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      >
                        ▼
                      </span>
                    ) : null}
                  </button>
                  {s.links.length > 0 && isOpen ? (
                    <div className="bg-[#faf8f7] pb-2">
                      {s.links.map((l) => (
                        <a
                          key={l.label}
                          href={l.href}
                          className="block py-2 pl-[52px] pr-5 text-[14px] text-[var(--bg-ink)] hover:text-[var(--bg-maroon)]"
                        >
                          {l.label}
                        </a>
                      ))}
                    </div>
                  ) : null}
                </div>
              );
            })}
            <a
              href="#"
              className="flex items-center gap-3 px-5 py-4 text-[15px] font-medium"
            >
              <NavIcon name="account" color="#96280c" className="h-5 w-5" />
              Log In / Sign Up
            </a>
          </div>
        </aside>
      </div>
    </>
  );
}
