"use client";

import { useRef } from "react";
import type { Title } from "@/lib/types";
import TitleCard from "./TitleCard";

export default function Row({ title, items }: { title: string; items: Title[] }) {
  const ref = useRef<HTMLDivElement>(null);
  if (!items.length) return null;

  const scroll = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: "smooth" });
  };

  return (
    <section className="mb-10">
      <h2 className="mb-3 px-4 text-lg font-bold sm:px-6">{title}</h2>
      <div className="group/row relative">
        <button
          type="button" onClick={() => scroll(-1)} aria-label={`${title} — sola kaydır`}
          className="absolute left-1 top-1/2 z-10 hidden h-9 w-9 -translate-y-1/2 rounded-full bg-black/70 text-lg opacity-0 transition-opacity group-hover/row:opacity-100 lg:block"
        >
          ‹
        </button>
        <div ref={ref} className="row-scroll flex gap-3 overflow-x-auto px-4 pb-1 sm:px-6">
          {items.map((t) => (
            <div key={`${t.kind}-${t.id}`} className="w-[140px] shrink-0 sm:w-[168px]">
              <TitleCard t={t} />
            </div>
          ))}
        </div>
        <button
          type="button" onClick={() => scroll(1)} aria-label={`${title} — sağa kaydır`}
          className="absolute right-1 top-1/2 z-10 hidden h-9 w-9 -translate-y-1/2 rounded-full bg-black/70 text-lg opacity-0 transition-opacity group-hover/row:opacity-100 lg:block"
        >
          ›
        </button>
      </div>
    </section>
  );
}
