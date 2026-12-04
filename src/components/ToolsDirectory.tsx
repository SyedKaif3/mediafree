"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Film,
  Image as ImageIcon,
  Layers,
  Mic,
  Search,
  SlidersHorizontal,
  Sparkles,
  Wand2,
  X,
} from "lucide-react";
import { MEDIA_TOOLS, MediaTool, ToolCategory } from "@/data/tools";

const CATEGORIES: ("All" | ToolCategory)[] = [
  "All",
  "Video Gen",
  "Image & Design",
  "Voice & Audio",
  "Upscalers & BG",
];

type QuickFilter = "noSignup" | "noWatermark" | "openSource" | "browserBased";

function categoryIcon(cat: ToolCategory) {
  switch (cat) {
    case "Video Gen":
      return <Film className="h-3.5 w-3.5" />;
    case "Image & Design":
      return <ImageIcon className="h-3.5 w-3.5" />;
    case "Voice & Audio":
      return <Mic className="h-3.5 w-3.5" />;
    case "Upscalers & BG":
      return <Wand2 className="h-3.5 w-3.5" />;
  }
}

function categoryBadgeStyle(cat: ToolCategory) {
  switch (cat) {
    case "Video Gen":
      return "border-sky-300/30 bg-sky-400/10 text-sky-200";
    case "Image & Design":
      return "border-amber-200/30 bg-amber-300/10 text-amber-200";
    case "Voice & Audio":
      return "border-emerald-300/30 bg-emerald-400/10 text-emerald-200";
    case "Upscalers & BG":
      return "border-indigo-300/30 bg-indigo-400/10 text-indigo-200";
  }
}

export function ToolsDirectory() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<"All" | ToolCategory>("All");
  const [quickFilters, setQuickFilters] = useState<Record<QuickFilter, boolean>>({
    noSignup: false,
    noWatermark: false,
    openSource: false,
    browserBased: false,
  });
  const [sortBy, setSortBy] = useState<"recommended" | "name">("recommended");
  const [activeTool, setActiveTool] = useState<MediaTool | null>(null);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);
  const [confirmToolId, setConfirmToolId] = useState<string | null>(null);

  const searchRef = useRef<HTMLInputElement>(null);
  const specsDialogRef = useRef<HTMLDialogElement>(null);
  const compareDialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (
        e.key === "/" &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA" &&
        !activeTool &&
        !compareOpen
      ) {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeTool, compareOpen]);

  useEffect(() => {
    const dlg = specsDialogRef.current;
    if (!dlg) return;
    if (activeTool && !dlg.open) dlg.showModal();
    else if (!activeTool && dlg.open) dlg.close();
  }, [activeTool]);

  useEffect(() => {
    const dlg = compareDialogRef.current;
    if (!dlg) return;
    if (compareOpen && !dlg.open) dlg.showModal();
    else if (!compareOpen && dlg.open) dlg.close();
  }, [compareOpen]);

  const stats = useMemo(() => {
    return {
      total: MEDIA_TOOLS.length,
      noSignup: MEDIA_TOOLS.filter((t) => !t.signupRequired).length,
      noWatermark: MEDIA_TOOLS.filter((t) => t.watermark === "None").length,
      openSource: MEDIA_TOOLS.filter((t) => t.openSource).length,
    };
  }, []);

  const filteredTools = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = MEDIA_TOOLS.filter((t) => {
      if (category !== "All" && t.category !== category) return false;
      if (quickFilters.noSignup && t.signupRequired) return false;
      if (quickFilters.noWatermark && t.watermark !== "None") return false;
      if (quickFilters.openSource && !t.openSource) return false;
      if (quickFilters.browserBased && !t.browserBased) return false;
      if (!q) return true;
      return [t.name, t.category, t.summary, t.bestFor, t.platform, t.freeTier]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });

    if (sortBy === "name") {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    return list;
  }, [search, category, quickFilters, sortBy]);

  const hasActiveFilters =
    search.trim() !== "" ||
    category !== "All" ||
    Object.values(quickFilters).some(Boolean);

  function resetAll() {
    setSearch("");
    setCategory("All");
    setQuickFilters({
      noSignup: false,
      noWatermark: false,
      openSource: false,
      browserBased: false,
    });
    setSortBy("recommended");
  }

  function toggleQuickFilter(key: QuickFilter) {
    setQuickFilters((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  function toggleCompare(id: string) {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 3) return prev;
      return [...prev, id];
    });
  }

  function handleCardMouseMove(e: React.PointerEvent<HTMLElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  }

  const comparedTools = useMemo(
    () => compareIds.map((id) => MEDIA_TOOLS.find((t) => t.id === id)).filter(Boolean) as MediaTool[],
    [compareIds]
  );

  return (
    <>
      {/* Editorial Hero Header */}
      <section className="mx-auto max-w-5xl px-4 pt-10 pb-6 sm:px-8 sm:pt-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <div className="float-slow mb-3 inline-flex items-center gap-2 rounded-full border border-[#ddd5c7]/25 bg-[#222b39]/90 px-3 py-1 text-xs font-semibold text-[#ddd5c7] shadow-xs">
              <Sparkles className="h-3.5 w-3.5 text-[#ddd5c7] animate-pulse" />
              <span>Curated by @NINJA____1 &bull; 100% Clean &amp; Free</span>
            </div>
            <h1 className="hero-gradient-text text-3xl font-extrabold tracking-tight sm:text-5xl">
              Free AI Media &amp; Design Tools
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#a8b0bc] sm:text-base">
              Verified free tools for AI video, voiceovers, design, and upscaling—zero fluff, zero NSFW.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-2 shrink-0">
            <div className="studio-card px-3.5 py-2.5" style={{ "--card-index": 0 } as React.CSSProperties}>
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#7f8a9b]">Total Tools</p>
              <p className="text-lg font-extrabold text-[#efece4]">{stats.total}</p>
            </div>
            <div className="studio-card px-3.5 py-2.5" style={{ "--card-index": 1 } as React.CSSProperties}>
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#7f8a9b]">No Sign-up</p>
              <p className="text-lg font-extrabold text-emerald-300">{stats.noSignup}</p>
            </div>
            <div className="studio-card px-3.5 py-2.5" style={{ "--card-index": 2 } as React.CSSProperties}>
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#7f8a9b]">No Watermark</p>
              <p className="text-lg font-extrabold text-[#ddd5c7]">{stats.noWatermark}</p>
            </div>
            <div className="studio-card px-3.5 py-2.5" style={{ "--card-index": 3 } as React.CSSProperties}>
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#7f8a9b]">Open Source</p>
              <p className="text-lg font-extrabold text-sky-300">{stats.openSource}</p>
            </div>
          </div>
        </div>

        {/* Search, Sort & Filters Bar */}
        <div className="mt-8 rounded-2xl border border-[#3a4659]/80 bg-[#222b39]/85 backdrop-blur-xl p-4 shadow-lg space-y-3.5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1">
              <label htmlFor="tool-search" className="sr-only">
                Search tools
              </label>
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7f8a9b]" />
              <input
                ref={searchRef}
                id="tool-search"
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search Photopea, Kokoro TTS, Runway, Upscayl..."
                className="w-full rounded-xl border border-[#3a4659] bg-[#181f2a]/90 py-2.5 pl-10 pr-10 text-sm text-[#efece4] placeholder-[#7f8a9b] transition-colors focus:border-[#ddd5c7] focus:outline-none"
              />
              <kbd className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 hidden sm:inline-flex rounded border border-[#3a4659] bg-[#222b39] px-1.5 py-0.5 font-mono text-[10px] text-[#7f8a9b]">
                /
              </kbd>
            </div>

            <div className="flex items-center gap-2">
              <SlidersHorizontal className="h-3.5 w-3.5 text-[#7f8a9b]" />
              <label htmlFor="tool-sort" className="text-xs font-medium text-[#a8b0bc]">
                Sort:
              </label>
              <select
                id="tool-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as "recommended" | "name")}
                className="rounded-xl border border-[#3a4659] bg-[#181f2a]/90 px-3 py-2 text-xs font-semibold text-[#efece4] focus:border-[#ddd5c7] focus:outline-none"
              >
                <option value="recommended">Recommended</option>
                <option value="name">Name (A–Z)</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by category">
              {CATEGORIES.map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all duration-200 active:scale-95 ${
                      active
                        ? "border-[#ddd5c7] bg-[#ddd5c7] text-[#181f2a] shadow-sm"
                        : "border-[#3a4659] bg-[#181f2a]/80 text-[#a8b0bc] hover:border-[#ddd5c7]/50 hover:text-[#efece4]"
                    }`}
                  >
                    {cat !== "All" && categoryIcon(cat)}
                    <span>{cat}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Quick filters">
              {(
                [
                  ["noSignup", "No Sign-up"],
                  ["noWatermark", "No Watermark"],
                  ["openSource", "Open Source"],
                  ["browserBased", "Browser"],
                ] as [QuickFilter, string][]
              ).map(([key, label]) => {
                const active = quickFilters[key];
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => toggleQuickFilter(key)}
                    aria-pressed={active}
                    className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-all duration-200 active:scale-95 ${
                      active
                        ? "border-[#efece4] bg-[#efece4] text-[#181f2a]"
                        : "border-[#3a4659] bg-[#181f2a]/80 text-[#a8b0bc] hover:border-[#ddd5c7]/50 hover:text-[#efece4]"
                    }`}
                  >
                    {active && <Check className="h-3 w-3" />}
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 2-Column Editorial Cards Grid */}
      <section className="mx-auto max-w-5xl px-4 pb-16 sm:px-8">
        <div className="mb-4 flex items-center justify-between text-xs font-medium text-[#a8b0bc]">
          <p aria-live="polite">
            Showing {filteredTools.length} of {MEDIA_TOOLS.length} tools
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetAll}
              className="text-[#ddd5c7] underline underline-offset-4 hover:text-[#efece4]"
            >
              Reset filters
            </button>
          )}
        </div>

        {filteredTools.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#3a4659] bg-[#222b39]/70 px-6 py-14 text-center">
            <p className="text-sm font-semibold text-[#efece4]">No tools match these filters.</p>
            <button
              type="button"
              onClick={resetAll}
              className="mt-4 rounded-xl bg-[#ddd5c7] px-4 py-2 text-xs font-semibold text-[#181f2a] hover:bg-[#efece4]"
            >
              Show all tools
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {filteredTools.map((tool, index) => {
              const isCompared = compareIds.includes(tool.id);
              const isConfirming = confirmToolId === tool.id;

              return (
                <article
                  key={tool.id}
                  onPointerMove={handleCardMouseMove}
                  style={{ "--card-index": index } as React.CSSProperties}
                  className={`studio-card flex flex-col p-5 ${
                    isCompared ? "!border-[#ddd5c7] ring-1 ring-[#ddd5c7]/35" : ""
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h2 className="text-base font-bold tracking-tight text-[#efece4]">
                        {tool.name}
                      </h2>
                      <p className="mt-0.5 text-[11px] font-medium text-[#7f8a9b]">
                        {tool.bestFor} &bull; {tool.platform}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${categoryBadgeStyle(
                        tool.category
                      )}`}
                    >
                      {categoryIcon(tool.category)}
                      <span>{tool.category}</span>
                    </span>
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-[#a8b0bc]">{tool.summary}</p>

                  <div className="mt-4 flex flex-wrap gap-1.5 text-[11px] font-medium">
                    <span className="rounded-lg border border-[#3a4659] bg-[#181f2a]/80 px-2.5 py-1 text-[#efece4]">
                      {tool.freeTier}
                    </span>
                    <span
                      className={`rounded-lg border px-2.5 py-1 ${
                        tool.watermark === "None"
                          ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-200"
                          : "border-amber-300/30 bg-amber-300/10 text-amber-200"
                      }`}
                    >
                      {tool.watermark === "None" ? "No Watermark" : tool.watermark}
                    </span>
                    <span className="rounded-lg border border-[#3a4659] bg-[#181f2a]/80 px-2.5 py-1 text-[#a8b0bc]">
                      {tool.signupRequired ? "Sign-up" : "No Sign-up"}
                    </span>
                    {tool.openSource && (
                      <span className="rounded-lg border border-sky-300/30 bg-sky-400/10 text-sky-200 px-2.5 py-1">
                        Open Source
                      </span>
                    )}
                  </div>

                  <div className="mt-auto pt-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setConfirmToolId((prev) => (prev === tool.id ? null : tool.id))
                        }
                        className="min-w-[120px] flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#ddd5c7] px-3 py-2 text-xs font-semibold text-[#181f2a] transition-all duration-200 hover:bg-[#efece4] hover:-translate-y-0.5 active:scale-95"
                      >
                        <span>Open Tool</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>

                      <button
                        type="button"
                        onClick={() => setActiveTool(tool)}
                        className="rounded-xl border border-[#3a4659] bg-[#181f2a]/80 px-3 py-2 text-xs font-semibold text-[#efece4] transition-all duration-200 hover:border-[#ddd5c7] hover:text-[#ddd5c7] active:scale-95"
                      >
                        Specs
                      </button>

                      <button
                        type="button"
                        onClick={() => toggleCompare(tool.id)}
                        className={`rounded-xl border px-3 py-2 text-xs font-semibold transition-all duration-200 active:scale-95 ${
                          isCompared
                            ? "border-[#ddd5c7] bg-[#ddd5c7]/15 text-[#ddd5c7]"
                            : "border-[#3a4659] bg-[#181f2a]/80 text-[#a8b0bc] hover:border-[#ddd5c7] hover:text-[#efece4]"
                        }`}
                      >
                        {isCompared ? "Added" : "Compare"}
                      </button>
                    </div>

                    {isConfirming && (
                      <div className="slide-up-bar mt-2.5 flex items-center justify-between gap-2 rounded-xl border border-[#3a4659] bg-[#181f2a] px-3 py-2 text-xs">
                        <span className="truncate font-medium text-[#efece4]">
                          Open {tool.name}?
                        </span>
                        <div className="flex shrink-0 items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => setConfirmToolId(null)}
                            className="rounded-lg border border-[#3a4659] bg-[#222b39] px-2.5 py-1 text-[11px] font-semibold text-[#a8b0bc] hover:text-[#efece4]"
                          >
                            Cancel
                          </button>
                          <a
                            href={tool.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setConfirmToolId(null)}
                            className="rounded-lg bg-[#ddd5c7] px-2.5 py-1 text-[11px] font-semibold text-[#181f2a] hover:bg-[#efece4]"
                          >
                            Continue
                          </a>
                        </div>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Floating Compare Bar */}
      {compareIds.length > 0 && (
        <div className="slide-up-bar fixed bottom-20 lg:bottom-5 left-1/2 z-40 w-[calc(100%-2rem)] max-w-xl -translate-x-1/2 rounded-2xl border border-[#3a4659] bg-[#1e2634]/95 px-4 py-3 shadow-2xl backdrop-blur-xl">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#ddd5c7]/15 text-xs font-bold text-[#ddd5c7]">
                {compareIds.length}
              </span>
              <p className="truncate text-xs font-semibold text-[#efece4]">
                {comparedTools.map((t) => t.name).join(" vs ")}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => setCompareIds([])}
                className="rounded-lg border border-[#3a4659] px-2.5 py-1.5 text-xs font-semibold text-[#a8b0bc] hover:text-[#efece4]"
              >
                Clear
              </button>
              <button
                type="button"
                disabled={compareIds.length < 2}
                onClick={() => setCompareOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#ddd5c7] px-3.5 py-1.5 text-xs font-semibold text-[#181f2a] hover:bg-[#efece4] disabled:opacity-40"
              >
                <Layers className="h-3.5 w-3.5" />
                <span>Compare</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Specs Modal */}
      <dialog
        ref={specsDialogRef}
        onClose={() => setActiveTool(null)}
        aria-labelledby="specs-title"
        className="m-auto w-[calc(100%-2rem)] max-w-lg max-h-[90dvh] overflow-y-auto rounded-2xl border border-[#3a4659] bg-[#1e2634] p-6 text-[#efece4] shadow-2xl"
      >
        {activeTool && (
          <div>
            <div className="flex items-start justify-between gap-4 border-b border-[#3a4659] pb-4">
              <div>
                <span
                  className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${categoryBadgeStyle(
                    activeTool.category
                  )}`}
                >
                  {activeTool.category}
                </span>
                <h2 id="specs-title" className="mt-2 text-lg font-bold text-[#efece4]">
                  {activeTool.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveTool(null)}
                aria-label="Close"
                className="rounded-lg p-1.5 text-[#a8b0bc] hover:bg-[#2b3648] hover:text-[#efece4]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-[#a8b0bc]">{activeTool.summary}</p>

            <dl className="mt-4 grid grid-cols-2 gap-3 rounded-xl border border-[#3a4659] bg-[#181f2a] p-4 text-xs">
              <div>
                <dt className="text-[10px] font-bold uppercase tracking-wider text-[#7f8a9b]">Free Tier</dt>
                <dd className="mt-0.5 font-semibold text-[#efece4]">{activeTool.freeTier}</dd>
              </div>
              <div>
                <dt className="text-[10px] font-bold uppercase tracking-wider text-[#7f8a9b]">Watermark</dt>
                <dd className="mt-0.5 font-semibold text-[#efece4]">{activeTool.watermark}</dd>
              </div>
              <div>
                <dt className="text-[10px] font-bold uppercase tracking-wider text-[#7f8a9b]">Sign-up</dt>
                <dd className="mt-0.5 font-semibold text-[#efece4]">
                  {activeTool.signupRequired ? "Required" : "Not Required"}
                </dd>
              </div>
              <div>
                <dt className="text-[10px] font-bold uppercase tracking-wider text-[#7f8a9b]">License</dt>
                <dd className="mt-0.5 font-semibold text-[#efece4]">
                  {activeTool.openSource ? "Open Source" : "Free Web Tier"}
                </dd>
              </div>
            </dl>

            <div className="mt-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#7f8a9b]">
                Highlights
              </h3>
              <ul className="mt-2 space-y-1.5 text-xs text-[#a8b0bc]">
                {activeTool.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ddd5c7]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border-t border-[#3a4659] pt-4">
              <a
                href={activeTool.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#ddd5c7] px-4 py-2.5 text-xs font-semibold text-[#181f2a] transition-all hover:bg-[#efece4] active:scale-95"
              >
                <span>Visit {activeTool.name}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        )}
      </dialog>

      {/* Compare Modal */}
      <dialog
        ref={compareDialogRef}
        onClose={() => setCompareOpen(false)}
        aria-labelledby="compare-title"
        className="m-auto w-[calc(100%-2rem)] max-w-3xl max-h-[90dvh] overflow-y-auto rounded-2xl border border-[#3a4659] bg-[#1e2634] p-6 text-[#efece4] shadow-2xl"
      >
        <div className="flex items-center justify-between gap-4 border-b border-[#3a4659] pb-4">
          <h2 id="compare-title" className="text-lg font-bold text-[#efece4]">
            Compare Tools
          </h2>
          <button
            type="button"
            onClick={() => setCompareOpen(false)}
            aria-label="Close"
            className="rounded-lg p-1.5 text-[#a8b0bc] hover:bg-[#2b3648] hover:text-[#efece4]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-[#3a4659]">
                <th className="py-2.5 pr-4 font-semibold text-[#7f8a9b]">Metric</th>
                {comparedTools.map((t) => (
                  <th key={t.id} className="py-2.5 px-3 font-bold text-[#efece4]">
                    {t.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#3a4659]/50">
              {[
                ["Category", (t: MediaTool) => t.category],
                ["Free Tier", (t: MediaTool) => t.freeTier],
                ["Watermark", (t: MediaTool) => t.watermark],
                ["Sign-up", (t: MediaTool) => (t.signupRequired ? "Required" : "No Sign-up")],
                ["Open Source", (t: MediaTool) => (t.openSource ? "Yes" : "No")],
                ["Platform", (t: MediaTool) => t.platform],
                ["Best For", (t: MediaTool) => t.bestFor],
              ].map(([label, getter]) => (
                <tr key={label as string}>
                  <td className="py-2.5 pr-4 font-semibold text-[#a8b0bc]">{label as string}</td>
                  {comparedTools.map((t) => (
                    <td key={t.id} className="py-2.5 px-3 text-[#efece4]">
                      {(getter as (x: MediaTool) => string)(t)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </dialog>
    </>
  );
}
