"use client";

import { useState } from "react";
import { ICONS, PRODUCTS } from "@/lib/site-data";

export function VersionInfo() {
  return (
    <div className="bg-[var(--bg-cream)] py-6">
      <div className="bg-container">
        <p className="text-[15px]">
          <a href="#" className="link-red underline">
            Reina-Valera Antigua
          </a>{" "}
          <strong>(RVA)</strong>
        </p>
        <p className="mt-3 max-w-[880px] text-[14.5px] leading-relaxed">
          Reina-Valera Antigua (1909). Esta edición se encuentra en el dominio
          público, por lo que su texto puede copiarse y distribuirse
          libremente. Si desea más información visite{" "}
          <a href="#" className="link-red underline">
            americanbible.org
          </a>
          ,{" "}
          <a href="#" className="link-red underline">
            unitedbiblesocieties.org
          </a>
          ,{" "}
          <a href="#" className="link-red underline">
            vivelabiblia.com
          </a>
          .
        </p>

        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-start">
          <img
            src={ICONS.rvrBanner}
            alt="Recursos"
            className="h-[86px] w-[160px] shrink-0 object-cover"
          />
          <div>
            <h3 className="text-[16px] font-bold uppercase">
              Más información sobre la Reina-Valera
            </h3>
            <ul className="mt-1 space-y-1 text-[14.5px]">
              <li>
                <a href="#" className="link-red underline">
                  Más información sobre Vive la Biblia
                </a>
              </li>
              <li>
                <a href="#" className="link-red underline">
                  Más información sobre las Sociedades Bíblicas Unidas.
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export function PlusPromo() {
  return (
    <div className="bg-[#f3efe9] py-6">
      <div className="bg-container">
        <p className="text-[15px] leading-relaxed">
          <span className="mr-2 inline-block rounded-sm bg-[#1a7fb5] px-[6px] py-[2px] align-middle text-[10px] font-bold uppercase tracking-wide text-white">
            Plus
          </span>
          <strong>Want help understanding this passage?</strong> Explore trusted
          study tools in the <strong>Resources</strong> tab. Discover{" "}
          <strong>deeper insight</strong> with Bible Gateway Plus.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-5">
          <button
            type="button"
            className="rounded-[3px] border border-[var(--bg-maroon)] px-4 py-2 text-[14px] text-[var(--bg-maroon)] transition-colors hover:bg-[var(--bg-maroon)] hover:text-white"
          >
            Start 7-day free trial
          </button>
          <a href="#" className="text-[14px] hover:underline">
            Learn More
          </a>
        </div>
      </div>
    </div>
  );
}

export function Recommends() {
  return (
    <div className="border-b border-[#e4dfdb] bg-white py-12">
      <div className="bg-container">
        <h2 className="text-center text-[17px] uppercase tracking-[0.06em] text-[var(--bg-ink)]">
          Bible Gateway Recommends
        </h2>
        <div className="mx-auto mt-8 grid max-w-[620px] grid-cols-1 gap-10 sm:grid-cols-2">
          {PRODUCTS.map((p) => (
            <div key={p.title} className="flex flex-col">
              <div className="flex h-[130px] items-end justify-center sm:justify-start">
                <img
                  src={p.img}
                  alt={p.title}
                  className="max-h-[130px] w-auto object-contain"
                />
              </div>
              <p className="mt-4 text-[14.5px] leading-snug">{p.title}</p>
              <p className="mt-2 text-[14.5px] text-[#6b7377] line-through">
                Retail: {p.retail}
              </p>
              <p className="text-[14.5px] font-bold">Our Price: {p.price}</p>
              <p className="text-[14.5px]">Save: {p.save}</p>
              <button
                type="button"
                className="mt-5 w-[108px] rounded-[3px] bg-[var(--bg-buy)] py-[9px] text-[14px] text-white transition-colors hover:bg-[#0f5391]"
              >
                Buy Now
              </button>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <a
            href="#"
            className="text-[14px] uppercase tracking-[0.06em] hover:underline"
          >
            View more titles
          </a>
        </div>
      </div>
    </div>
  );
}

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <div className="bg-[var(--bg-yellow-soft)] py-8">
      <div className="bg-container">
        <h2 className="text-[22px] font-bold">
          Sign Up for Bible Gateway: News &amp; Knowledge
        </h2>
        <p className="mt-2 text-[15px]">
          Get weekly Bible news, info, reflections, and deals in your inbox.
        </p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (email.trim()) setSent(true);
          }}
          className="mt-4"
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your Email Address"
            className="h-[44px] w-full rounded-[3px] border border-[#c9c3bd] bg-white px-3 text-[15px] outline-none focus:border-[var(--bg-maroon)]"
          />
          <button
            type="submit"
            className="mt-3 h-[44px] w-full rounded-[3px] bg-[var(--bg-blue)] text-[15px] text-white transition-colors hover:bg-[#094c6e]"
          >
            {sent ? "Thanks for signing up!" : "Sign Up"}
          </button>
        </form>
        <p className="mt-4 text-[13px] leading-relaxed">
          By submitting your email address, you understand that you will receive
          email communications from Bible Gateway, operated by HarperCollins
          Christian Publishing, 501 Nelson Pl, Nashville, TN 37214 USA,
          including commercial communications and messages from partners of
          Bible Gateway. You may unsubscribe from Bible Gateway&rsquo;s emails
          at any time. If you have any questions, please review our{" "}
          <a href="#" className="underline">
            Privacy Policy
          </a>{" "}
          or email us at{" "}
          <a href="#" className="underline">
            privacy@biblegateway.com
          </a>
          .
        </p>
      </div>
    </div>
  );
}
