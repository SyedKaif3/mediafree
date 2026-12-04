import { SiteShell } from "@/components/SiteShell";
import { MEDIA_TOOLS } from "@/data/tools";
import { ArrowUpRight } from "lucide-react";

export default function AboutPage() {
  return (
    <SiteShell>
      <section className="mx-auto max-w-5xl px-4 pt-10 pb-16 sm:px-8 sm:pt-12">
        <div className="max-w-2xl">
          <h1 className="hero-gradient-text text-3xl font-extrabold tracking-tight sm:text-4xl">
            About NinjaMedia
          </h1>
          <p className="mt-2.5 text-sm text-[#a8b0bc] sm:text-base">
            A curated directory of {MEDIA_TOOLS.length} free AI video, audio, and design tools built for creators and developers.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div style={{ "--card-index": 0 } as React.CSSProperties} className="studio-card p-6">
            <h2 className="text-sm font-bold text-[#efece4]">Curation Standards</h2>
            <ul className="mt-3 space-y-1.5 text-xs text-[#a8b0bc]">
              <li>&bull; Verified free tiers, open-source apps, or Hugging Face Spaces</li>
              <li>&bull; Clear watermark and sign-up disclosures</li>
              <li>&bull; Strictly safe-for-work (zero adult or NSFW tools)</li>
            </ul>
          </div>

          <div style={{ "--card-index": 1 } as React.CSSProperties} className="studio-card p-6">
            <h2 className="text-sm font-bold text-[#efece4]">Privacy &amp; Security</h2>
            <p className="mt-2 text-xs leading-relaxed text-[#a8b0bc]">
              Static edge-cached architecture with zero tracking cookies, strict CSP headers, and open-source local alternatives highlighted first.
            </p>
          </div>

          <div style={{ "--card-index": 2 } as React.CSSProperties} className="studio-card p-6">
            <h2 className="text-sm font-bold text-[#efece4]">Creator</h2>
            <div className="mt-3 flex items-center gap-3">
              <img
                src="/pfp.jpg"
                alt="@NINJA____1"
                className="h-10 w-10 rounded-xl border border-[#3a4659] object-cover transition-transform duration-300 hover:scale-105"
              />
              <div>
                <p className="text-xs font-bold text-[#efece4]">NINJA (@NINJA____1)</p>
                <p className="text-[11px] text-[#a8b0bc]">Free AI Tools &amp; Open-Source Curations</p>
              </div>
            </div>
            <a
              href="https://x.com/intent/follow?screen_name=NINJA____1"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-[#ddd5c7] px-3.5 py-2 text-xs font-semibold text-[#181f2a] transition-all duration-200 hover:bg-[#efece4] hover:-translate-y-0.5 active:scale-95"
            >
              <span>Follow @NINJA____1</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div style={{ "--card-index": 3 } as React.CSSProperties} className="studio-card p-6">
            <h2 className="text-sm font-bold text-[#efece4]">Suggested Creator</h2>
            <div className="mt-3 flex items-center gap-3">
              <img
                src="/zazzy.jpg"
                alt="@zazzy_stardust"
                className="h-10 w-10 rounded-xl border border-[#3a4659] object-cover transition-transform duration-300 hover:scale-105"
              />
              <div>
                <p className="text-xs font-bold text-[#efece4]">Zazzy Stardust (@zazzy_stardust)</p>
                <p className="text-[11px] text-[#a8b0bc]">AI, Tech &amp; Creative Finds on X</p>
              </div>
            </div>
            <a
              href="https://x.com/intent/follow?screen_name=zazzy_stardust"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 rounded-xl border border-[#3a4659] bg-[#1b222e] px-3.5 py-2 text-xs font-semibold text-[#efece4] transition-all duration-200 hover:border-[#ddd5c7] hover:text-[#ddd5c7] hover:-translate-y-0.5 active:scale-95"
            >
              <span>Follow @zazzy_stardust</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
