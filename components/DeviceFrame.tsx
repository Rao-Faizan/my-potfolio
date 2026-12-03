"use client";

import Image from "next/image";
import { useState } from "react";
import { Monitor, Smartphone } from "lucide-react";
import type { Project } from "@/lib/content";

/** A project screenshot in a browser or phone frame, with a toggle between the two. */
export default function DeviceFrame({ project, priority = false }: { project: Project; priority?: boolean }) {
  const [view, setView] = useState<"desktop" | "mobile">("desktop");

  return (
    <figure className="flex flex-col gap-3">
      <div className="relative overflow-hidden rounded-[3px] bg-paper-2 ring-1 ring-rule">
        <div className="aspect-[16/10.6] w-full">
          {view === "desktop" ? (
            <div className="flex h-full flex-col p-3 sm:p-5">
              <div className="flex flex-1 flex-col overflow-hidden rounded-[3px] bg-white shadow-[0_24px_48px_-28px_rgba(13,22,38,.45)] ring-1 ring-black/10">
                <div className="flex h-8 flex-none items-center gap-2 border-b border-black/[.07] bg-[#f7f6f3] px-3">
                  <span className="size-2.5 rounded-full bg-[#d9d5cc]" />
                  <span className="size-2.5 rounded-full bg-[#d9d5cc]" />
                  <span className="size-2.5 rounded-full bg-[#d9d5cc]" />
                  <span className="ui ml-3 truncate rounded-[3px] bg-white px-3 py-0.5 text-[0.75rem] text-slate ring-1 ring-black/[.06]">
                    {project.urlLabel}
                  </span>
                </div>
                <div className="relative flex-1">
                  <Image
                    src={project.desktop.src}
                    alt={project.desktop.alt}
                    fill
                    priority={priority}
                    sizes="(min-width: 1024px) 56vw, 100vw"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </div>
          ) : (
            <div className="flex h-full items-center justify-center py-4">
              <div className="relative aspect-[390/844] h-full overflow-hidden rounded-[22px] border-[6px] border-ink bg-ink shadow-[0_24px_48px_-24px_rgba(13,22,38,.55)]">
                <Image src={project.mobile.src} alt={project.mobile.alt} fill sizes="240px" className="object-cover object-top" />
              </div>
            </div>
          )}
        </div>
      </div>

      <figcaption className="flex flex-wrap items-center justify-between gap-3">
        <span className="ui text-[0.8125rem] text-slate">{project.note ?? "Live site, captured 30 Nov 2026."}</span>
        <span role="group" aria-label={`View ${project.name} as`} className="ui inline-flex rounded-full p-0.5 ring-1 ring-rule">
          {(["desktop", "mobile"] as const).map((v) => (
            <button
              key={v}
              type="button"
              aria-pressed={view === v}
              onClick={() => setView(v)}
              className={`flex min-h-9 items-center gap-1.5 rounded-full px-3 text-[0.8125rem] font-semibold transition-colors ${
                view === v ? "bg-ink text-paper" : "text-slate hover:text-ink"
              }`}
            >
              {v === "desktop" ? <Monitor className="size-3.5" aria-hidden="true" /> : <Smartphone className="size-3.5" aria-hidden="true" />}
              {v === "desktop" ? "Desktop" : "Phone"}
            </button>
          ))}
        </span>
      </figcaption>
    </figure>
  );
}
