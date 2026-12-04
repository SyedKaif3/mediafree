"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  CheckCircle2,
  Compass,
  Info,
  Lock,
  Sparkles,
  Table2,
  Workflow,
} from "lucide-react";

const NAV_ITEMS = [
  { href: "/", label: "Tools", icon: Compass },
  { href: "/workflows/", label: "Workflows", icon: Workflow },
  { href: "/stack/", label: "Limits", icon: Table2 },
  { href: "/about/", label: "About", icon: Info },
];

const SUGGESTED_CREATOR = {
  name: "Zazzy Stardust",
  handle: "@zazzy_stardust",
  bio: "AI, Tech & Creative Finds on X",
  avatar: "/zazzy.jpg",
  profileUrl: "https://x.com/zazzy_stardust",
  followUrl: "https://x.com/intent/follow?screen_name=zazzy_stardust",
};

let unlockedInWindow = false;

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const mainRef = useRef<HTMLElement>(null);
  const isUnlockedRef = useRef(unlockedInWindow);

  const [hasClickedFollow, setHasClickedFollow] = useState(false);
  const [unlockingAnim, setUnlockingAnim] = useState(false);

  useEffect(() => {
    if (unlockedInWindow) {
      isUnlockedRef.current = true;
      document.body.classList.add("gate-unlocked");
      const dlg = dialogRef.current;
      if (dlg?.open) dlg.close();
      return;
    }

    isUnlockedRef.current = false;
    document.body.classList.remove("gate-unlocked");
    const dlg = dialogRef.current;
    if (dlg && !dlg.open) {
      dlg.showModal();
    }
  }, [pathname]);

  function handleInternalNavClick() {
    // Internal Next.js Link navigation keeps unlockedInWindow = true
  }

  function handleFollowClick() {
    setHasClickedFollow(true);
  }

  function handleUnlockClick() {
    if (!hasClickedFollow) return;
    unlockedInWindow = true;
    isUnlockedRef.current = true;
    setUnlockingAnim(true);
    document.body.classList.add("gate-unlocked");
    dialogRef.current?.close();
  }

  function reopenFollowModal() {
    setHasClickedFollow(true);
    const dlg = dialogRef.current;
    if (dlg && !dlg.open) dlg.showModal();
  }

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Animated Moon Haze Background Stage (visible behind Follow Gate on first load/refresh) */}
      <section aria-hidden="true" className="gate-ambient-stage">
        <div className="gate-orb gate-orb-1" />
        <div className="gate-orb gate-orb-2" />
        <div className="gate-orb gate-orb-3" />
        <div className="gate-ring" />
        <div className="gate-ring-inner" />
        <div className="gate-streak top-[18%]" />
        <div className="gate-streak gate-streak-2" />
      </section>

      {/* Desktop Left Sidebar Navigation (Moon Haze Slate) */}
      <aside className="hidden lg:flex lg:w-64 lg:shrink-0 lg:flex-col lg:justify-between border-r border-[#3a4659]/70 bg-[#1a212d]/85 backdrop-blur-xl sticky top-0 h-screen p-5">
        <div>
          <Link
            href="/"
            prefetch={false}
            onClick={handleInternalNavClick}
            className="flex items-center gap-3 group"
          >
            <img
              src="/pfp.jpg"
              alt="NINJA (@NINJA____1)"
              className="h-10 w-10 rounded-xl border border-[#3a4659] object-cover shadow-sm transition-transform duration-300 group-hover:scale-105 group-hover:rotate-2"
            />
            <div>
              <span className="block text-sm font-bold tracking-tight text-[#efece4]">
                NinjaMedia
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#ddd5c7]">
                <Sparkles className="h-3 w-3 text-[#ddd5c7] animate-pulse" />
                Free AI Studio Hub
              </span>
            </div>
          </Link>

          <nav aria-label="Sidebar navigation" className="mt-8 space-y-1.5">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active =
                pathname === item.href ||
                (item.href !== "/" && pathname?.startsWith(item.href.replace(/\/$/, "")));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  prefetch={false}
                  onClick={handleInternalNavClick}
                  className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all duration-200 ${
                    active
                      ? "bg-[#ddd5c7] text-[#181f2a] shadow-md shadow-black/25 translate-x-0.5"
                      : "text-[#a8b0bc] hover:bg-[#263040] hover:text-[#efece4] hover:translate-x-1"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Creator Follow Card */}
        <div className="rounded-2xl border border-[#3a4659]/80 bg-[#222b39]/90 p-3.5 shadow-lg">
          <div className="flex items-center gap-2.5">
            <img
              src="/pfp.jpg"
              alt="@NINJA____1"
              className="h-8 w-8 rounded-lg border border-[#3a4659] object-cover"
            />
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-[#efece4]">NINJA</p>
              <p className="truncate text-[11px] text-[#ddd5c7]">@NINJA____1</p>
            </div>
          </div>
          <button
            type="button"
            onClick={reopenFollowModal}
            className="pulse-glow mt-3 w-full rounded-xl bg-[#ddd5c7] px-3 py-2 text-xs font-semibold text-[#181f2a] transition-all duration-200 hover:bg-[#efece4] hover:-translate-y-0.5 active:scale-95"
          >
            Follow &amp; Suggestions
          </button>
        </div>
      </aside>

      {/* Mobile Compact Header */}
      <header className="lg:hidden sticky top-0 z-30 border-b border-[#3a4659]/70 bg-[#1a212d]/90 backdrop-blur-xl">
        <div className="flex items-center justify-between px-4 py-3">
          <Link
            href="/"
            prefetch={false}
            onClick={handleInternalNavClick}
            className="flex items-center gap-2.5"
          >
            <img
              src="/pfp.jpg"
              alt="NINJA (@NINJA____1)"
              className="h-8 w-8 rounded-lg border border-[#3a4659] object-cover"
            />
            <span className="text-sm font-bold tracking-tight text-[#efece4]">
              NinjaMedia
            </span>
          </Link>

          <button
            type="button"
            onClick={reopenFollowModal}
            className="rounded-full bg-[#ddd5c7] px-3.5 py-1.5 text-xs font-semibold text-[#181f2a] shadow-sm transition-transform active:scale-95"
          >
            Follow @NINJA____1
          </button>
        </div>
      </header>

      {/* Main Content Area + Footer */}
      <div className="flex-1 flex flex-col min-w-0 pb-20 lg:pb-0">
        <main ref={mainRef} className={`flex-1 page-enter ${unlockingAnim ? "site-unlocking" : ""}`}>
          {children}
        </main>

        <footer className="border-t border-[#3a4659]/70 bg-[#161c26]/85">
          <div className="mx-auto flex max-w-5xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div>
              <div className="flex items-center gap-2 text-sm font-bold text-[#efece4]">
                <img src="/pfp.jpg" alt="" className="h-5 w-5 rounded-md object-cover" aria-hidden="true" />
                <span>NinjaMedia</span>
              </div>
              <p className="mt-1 text-xs text-[#a8b0bc]">
                Curated free AI video, audio, and design tools by NINJA. Safe, clean, and productivity-focused.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <a
                href="https://x.com/intent/follow?screen_name=NINJA____1"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#3a4659] bg-[#222b39] px-3.5 py-2 text-xs font-medium text-[#efece4] transition-all duration-200 hover:border-[#ddd5c7] hover:-translate-y-0.5"
              >
                <img src="/pfp.jpg" alt="" className="h-4 w-4 rounded-full object-cover" aria-hidden="true" />
                <span>@NINJA____1</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#a8b0bc]" />
              </a>

              <a
                href={SUGGESTED_CREATOR.followUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#3a4659] bg-[#222b39] px-3.5 py-2 text-xs font-medium text-[#efece4] transition-all duration-200 hover:border-[#ddd5c7] hover:-translate-y-0.5"
              >
                <img src={SUGGESTED_CREATOR.avatar} alt="" className="h-4 w-4 rounded-full object-cover" aria-hidden="true" />
                <span>{SUGGESTED_CREATOR.handle}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#a8b0bc]" />
              </a>
            </div>
          </div>
        </footer>
      </div>

      {/* Mobile Bottom Floating Dock Navigation */}
      <nav
        aria-label="Mobile bottom navigation"
        className="lg:hidden fixed bottom-3 left-1/2 z-30 -translate-x-1/2 w-[calc(100%-1.5rem)] max-w-md rounded-2xl border border-[#3a4659]/80 bg-[#1a212d]/95 px-2 py-1.5 shadow-2xl shadow-black/50 backdrop-blur-xl"
      >
        <div className="flex items-center justify-around gap-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active =
              pathname === item.href ||
              (item.href !== "/" && pathname?.startsWith(item.href.replace(/\/$/, "")));
            return (
              <Link
                key={item.href}
                href={item.href}
                prefetch={false}
                onClick={handleInternalNavClick}
                className={`flex flex-1 flex-col items-center gap-0.5 rounded-xl py-1.5 text-[10px] font-semibold transition-all duration-200 ${
                  active
                    ? "bg-[#ddd5c7] text-[#181f2a]"
                    : "text-[#a8b0bc] hover:text-[#efece4]"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Mandatory Follow Gate + @zazzy_stardust Suggestion Bar */}
      <dialog
        ref={dialogRef}
        onCancel={(e) => {
          if (!isUnlockedRef.current) e.preventDefault();
        }}
        aria-labelledby="follow-gate-title"
        className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl border border-[#3a4659] bg-[#1e2634] p-6 text-[#efece4] shadow-2xl"
      >
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src="/pfp.jpg"
              alt="NINJA"
              className="h-12 w-12 rounded-xl border border-[#3a4659] object-cover"
            />
            <div>
              <p className="text-sm font-bold text-[#efece4]">
                NINJA{" "}
                <a
                  href="https://x.com/NINJA____1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#ddd5c7] hover:underline"
                >
                  @NINJA____1
                </a>
              </p>
              <p className="text-xs text-[#a8b0bc]">Free AI Tools &amp; Media Hub</p>
            </div>
          </div>

          <span className="pulse-glow inline-flex items-center gap-1 rounded-full border border-[#ddd5c7]/30 bg-[#ddd5c7]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#ddd5c7]">
            <Lock className="h-3 w-3" />
            Required
          </span>
        </div>

        <h2 id="follow-gate-title" className="mt-5 text-lg font-bold tracking-tight text-[#efece4]">
          Follow @NINJA____1 to unlock NinjaMedia
        </h2>
        <p className="mt-1.5 text-xs leading-relaxed text-[#a8b0bc]">
          Get free AI video, audio, and design tools posted on X. Click Follow below, then enter the site.
        </p>

        <div className="mt-5 flex flex-col gap-2.5">
          <a
            href="https://x.com/intent/follow?screen_name=NINJA____1"
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleFollowClick}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#ddd5c7] px-4 py-2.5 text-xs font-semibold text-[#181f2a] shadow-sm transition-all duration-200 hover:bg-[#efece4] hover:-translate-y-0.5 active:scale-95"
          >
            <span>1. Follow @NINJA____1 on X</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            disabled={!hasClickedFollow}
            onClick={handleUnlockClick}
            className={`inline-flex w-full items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition-all duration-200 ${
              hasClickedFollow
                ? "border-emerald-400/40 bg-emerald-400/15 text-emerald-200 hover:bg-emerald-400/25 cursor-pointer hover:-translate-y-0.5 active:scale-95"
                : "border-[#3a4659] bg-[#181f2a] text-[#7f8a9b] cursor-not-allowed opacity-75"
            }`}
          >
            {hasClickedFollow && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-300" />}
            <span>2. I&apos;ve Followed — Continue to Website</span>
          </button>
        </div>

        {/* 2nd Creator Suggestion Bar (@zazzy_stardust) */}
        <div className="mt-5 rounded-xl border border-[#3a4659] bg-[#242e3d]/90 p-3.5">
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#7f8a9b]">
            Suggested Creator
          </p>
          <div className="mt-2.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <img
                src={SUGGESTED_CREATOR.avatar}
                alt={SUGGESTED_CREATOR.name}
                className="h-9 w-9 shrink-0 rounded-lg border border-[#3a4659] object-cover"
              />
              <div className="min-w-0">
                <p className="truncate text-xs font-bold text-[#efece4]">
                  {SUGGESTED_CREATOR.name}
                </p>
                <a
                  href={SUGGESTED_CREATOR.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block truncate text-[11px] font-medium text-[#ddd5c7] hover:underline"
                >
                  {SUGGESTED_CREATOR.handle}
                </a>
              </div>
            </div>

            <a
              href={SUGGESTED_CREATOR.followUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center gap-1 rounded-lg border border-[#3a4659] bg-[#181f2a] px-2.5 py-1.5 text-[11px] font-semibold text-[#efece4] transition-all duration-200 hover:border-[#ddd5c7] hover:text-[#ddd5c7] active:scale-95"
            >
              <span>Follow</span>
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
          <p className="mt-2 text-[11px] leading-snug text-[#a8b0bc]">
            {SUGGESTED_CREATOR.bio}
          </p>
        </div>
      </dialog>
    </div>
  );
}
