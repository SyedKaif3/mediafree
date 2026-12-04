import { SiteShell } from "@/components/SiteShell";
import { Film, Image as ImageIcon, Mic, ShieldCheck } from "lucide-react";

const WORKFLOWS = [
  {
    title: "Short-Form Video Pipeline",
    tag: "Video + Voice",
    icon: Film,
    steps: [
      "Generate clean voiceover using Kokoro TTS (zero watermark, instant).",
      "Create motion clips with Kling AI, Runway, or Wan 2.1 (Open Source).",
      "Add custom background music via Suno free daily credits.",
      "Add auto-captions in CapCut Web and design cover art in Photopea.",
    ],
  },
  {
    title: "Zero-Cost Podcast & Audio",
    tag: "Audio",
    icon: Mic,
    steps: [
      "Record or clean noisy tracks offline with Audacity + OpenVINO.",
      "Generate intro/outro narration using ElevenLabs or Chatterbox TTS.",
      "Create accurate SRT subtitles offline with Buzz (Whisper).",
    ],
  },
  {
    title: "Thumbnail & Brand Design",
    tag: "Design",
    icon: ImageIcon,
    steps: [
      "Render sharp typography and logos in Ideogram or Recraft V3 (SVG).",
      "Remove backgrounds cleanly with RMBG-2.0.",
      "Upscale assets 4x offline in Upscayl.",
      "Composite layers and export PNG/PSD in Photopea or Canva.",
    ],
  },
  {
    title: "100% Offline Local Stack",
    tag: "Privacy-First",
    icon: ShieldCheck,
    steps: [
      "Video: Wan 2.1 open weights in ComfyUI.",
      "Image: FLUX.1 Schnell + Krita AI Diffusion.",
      "Voice & Subtitles: Kokoro TTS + Buzz (Whisper) + Audacity OpenVINO.",
      "Upscaling: Upscayl desktop app (zero cloud uploads).",
    ],
  },
];

export default function WorkflowsPage() {
  return (
    <SiteShell>
      <section className="mx-auto max-w-5xl px-4 pt-10 pb-16 sm:px-8 sm:pt-12">
        <div className="max-w-2xl">
          <h1 className="hero-gradient-text text-3xl font-extrabold tracking-tight sm:text-4xl">
            Creator Workflows
          </h1>
          <p className="mt-2.5 text-sm text-[#a8b0bc] sm:text-base">
            Combine free AI tools into end-to-end video, audio, and design pipelines.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          {WORKFLOWS.map((wf, idx) => {
            const Icon = wf.icon;
            return (
              <article
                key={wf.title}
                style={{ "--card-index": idx } as React.CSSProperties}
                className="studio-card p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#ddd5c7]/25 bg-[#ddd5c7]/10 text-[#ddd5c7]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <h2 className="text-base font-bold text-[#efece4]">{wf.title}</h2>
                  </div>
                  <span className="rounded-full border border-[#3a4659] bg-[#1b222e] px-2.5 py-0.5 text-[11px] font-semibold text-[#a8b0bc]">
                    {wf.tag}
                  </span>
                </div>

                <ol className="mt-5 space-y-2.5 text-xs text-[#a8b0bc]">
                  {wf.steps.map((step, stepIdx) => (
                    <li key={step} className="flex items-start gap-2.5">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-[#3a4659] bg-[#1b222e] font-mono text-[10px] font-bold text-[#ddd5c7]">
                        {stepIdx + 1}
                      </span>
                      <span className="leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ol>
              </article>
            );
          })}
        </div>

        {/* Pro Creator Tips & Daily Free Credit Strategy */}
        <div
          style={{ "--card-index": 4 } as React.CSSProperties}
          className="studio-card mt-6 p-6"
        >
          <h2 className="text-base font-bold text-[#efece4]">
            Zero-Budget Pro Tips (Maximize Free Tiers)
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4 text-xs text-[#a8b0bc] sm:grid-cols-3">
            <div className="rounded-xl border border-[#3a4659] bg-[#181f2a]/80 p-4">
              <p className="font-bold text-[#ddd5c7]">1. Stack Daily Reset Credits</p>
              <p className="mt-1.5 leading-relaxed">
                Combine Kling AI, Hailuo AI, and Suno daily resets instead of burning one tool&apos;s monthly quota in a single session.
              </p>
            </div>
            <div className="rounded-xl border border-[#3a4659] bg-[#181f2a]/80 p-4">
              <p className="font-bold text-[#ddd5c7]">2. Upscale Before Exporting</p>
              <p className="mt-1.5 leading-relaxed">
                Generate drafts fast at 720p/1024px, clean backgrounds with RMBG-2.0 or Clipdrop, then upscale 4x offline in Upscayl.
              </p>
            </div>
            <div className="rounded-xl border border-[#3a4659] bg-[#181f2a]/80 p-4">
              <p className="font-bold text-[#ddd5c7]">3. Keep Audio 100% Watermark-Free</p>
              <p className="mt-1.5 leading-relaxed">
                Pair Kokoro TTS or Fish Audio with Audacity + OpenVINO noise cleanup and Buzz Whisper SRT captions.
              </p>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
