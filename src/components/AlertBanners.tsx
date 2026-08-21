"use client";

import { useState } from "react";

export default function AlertBanners() {
  const [showPreview, setShowPreview] = useState(true);
  const [showPlus, setShowPlus] = useState(true);

  return (
    <>
      {showPreview ? (
        <div className="relative bg-[var(--bg-yellow)] text-[var(--bg-ink)]">
          <div className="mx-auto flex min-h-[38px] w-full max-w-[1400px] items-center justify-center px-10 py-2 text-center text-[14px]">
            <a href="#" className="hover:underline">
              Preview the new <strong>Bible Gateway</strong>!
            </a>
          </div>
          <button
            type="button"
            aria-label="Close"
            onClick={() => setShowPreview(false)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[18px] leading-none opacity-70 hover:opacity-100"
          >
            &times;
          </button>
        </div>
      ) : null}

      {showPlus ? (
        <div className="relative hidden bg-[#f3efe9] text-[var(--bg-ink)] md:block">
          <div className="mx-auto flex min-h-[36px] w-full max-w-[1400px] items-center justify-center px-10 py-[6px] text-center text-[13px]">
            <a href="#" className="hover:underline">
              Study Bibles and commentary beside every verse.{" "}
              <strong>Annual plan under $5 a month.</strong> Start free.
            </a>
          </div>
          <button
            type="button"
            aria-label="Close"
            onClick={() => setShowPlus(false)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[17px] leading-none opacity-60 hover:opacity-100"
          >
            &times;
          </button>
        </div>
      ) : null}
    </>
  );
}
