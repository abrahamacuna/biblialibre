import { FOOTER_COLUMNS, ICONS } from "@/lib/site-data";

export default function SiteFooter() {
  return (
    <footer className="bg-white pb-12 pt-10">
      <div className="bg-container">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="mb-3 text-[14px] font-bold uppercase tracking-wide">
                {col.title}
              </h3>
              <ul className="space-y-[6px]">
                {col.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className={`text-[14px] leading-snug text-[var(--bg-ink)] hover:text-[var(--bg-maroon)] hover:underline ${
                        "bold" in col && col.bold?.includes(l)
                          ? "font-bold"
                          : ""
                      }`}
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center gap-4 border-t border-[#e4dfdb] pt-8">
          <img
            src={ICONS.logoMaroon}
            alt="Bible Gateway"
            className="h-[26px]"
          />
          <p className="max-w-[640px] text-center text-[12.5px] leading-relaxed text-[#6b7377]">
            Bible Gateway is a searchable online Bible in more than 200
            versions and 70 languages. This page is a design study recreation
            built for demonstration purposes; scripture shown is the
            public-domain Reina-Valera Antigua (1909).
          </p>
          <p className="text-[12.5px] text-[#6b7377]">
            &copy; {new Date().getFullYear()} Design study &mdash; not
            affiliated with Bible Gateway.
          </p>
        </div>
      </div>
    </footer>
  );
}
