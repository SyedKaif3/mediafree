import { SiteShell } from "@/components/SiteShell";
import { MEDIA_TOOLS } from "@/data/tools";

export default function StackLimitsPage() {
  return (
    <SiteShell>
      <section className="mx-auto max-w-5xl px-4 pt-10 pb-16 sm:px-8 sm:pt-12">
        <div className="max-w-2xl">
          <h1 className="hero-gradient-text text-3xl font-extrabold tracking-tight sm:text-4xl">
            Free Tier Limits &amp; Matrix
          </h1>
          <p className="mt-2.5 text-sm text-[#a8b0bc] sm:text-base">
            Quick comparison of watermarks, sign-up rules, and platforms across all {MEDIA_TOOLS.length} tools.
          </p>
        </div>

        <div className="studio-card mt-8 overflow-x-auto p-4 sm:p-6">
          <table className="w-full min-w-[700px] text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-[#3a4659] text-[11px] uppercase tracking-wider text-[#7f8a9b]">
                <th className="pb-3 pr-4 font-bold">Tool</th>
                <th className="pb-3 px-3 font-bold">Category</th>
                <th className="pb-3 px-3 font-bold">Free Tier</th>
                <th className="pb-3 px-3 font-bold">Watermark</th>
                <th className="pb-3 px-3 font-bold">Sign-up</th>
                <th className="pb-3 px-3 font-bold">Open Source</th>
                <th className="pb-3 pl-3 font-bold">Platform</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#3a4659]/50">
              {MEDIA_TOOLS.map((tool) => (
                <tr key={tool.id} className="transition-colors duration-200 hover:bg-[#2b3648]/60">
                  <td className="py-3 pr-4 font-bold text-[#efece4]">
                    <a
                      href={tool.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-[#ddd5c7] hover:underline"
                    >
                      {tool.name}
                    </a>
                  </td>
                  <td className="py-3 px-3 text-[#a8b0bc]">{tool.category}</td>
                  <td className="py-3 px-3 font-medium text-[#efece4]">{tool.freeTier}</td>
                  <td className="py-3 px-3">
                    <span
                      className={`inline-block rounded-full border px-2 py-0.5 text-[11px] font-semibold ${
                        tool.watermark === "None"
                          ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-300"
                          : "border-amber-300/30 bg-amber-300/10 text-amber-200"
                      }`}
                    >
                      {tool.watermark}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-[#a8b0bc]">
                    {tool.signupRequired ? "Required" : "No Sign-up"}
                  </td>
                  <td className="py-3 px-3 text-[#a8b0bc]">
                    {tool.openSource ? "Yes" : "No"}
                  </td>
                  <td className="py-3 pl-3 text-[#a8b0bc]">{tool.platform}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </SiteShell>
  );
}
