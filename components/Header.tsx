"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import Logo from "./Logo";

const NAV = [
  { href: "/", label: "Ana sayfa" },
  { href: "/filmler", label: "Filmler" },
  { href: "/diziler", label: "Diziler" },
  { href: "/anime", label: "Anime" },
  { href: "/belgesel", label: "Belgesel" },
  { href: "/18", label: "18+" },
];

export default function Header() {
  const path = usePathname();
  const router = useRouter();
  const params = useSearchParams();
  const [q, setQ] = useState(params.get("q") ?? "");
  const [open, setOpen] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (q.trim().length < 2) return;
    router.push(`/arama?q=${encodeURIComponent(q.trim())}`);
    setOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-line/60 bg-ink/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1600px] items-center gap-6 px-4 sm:px-6">
        <Logo />

        <nav aria-label="Ana menü" className="hidden items-center gap-1 lg:flex">
          {NAV.map((n) => {
            const active = n.href === "/" ? path === "/" : path.startsWith(n.href);
            return (
              <Link
                key={n.href}
                href={n.href}
                aria-current={active ? "page" : undefined}
                className={`focus-ring rounded px-3 py-2 text-sm transition-colors ${
                  active ? "text-fg" : "text-muted hover:text-fg"
                }`}
              >
                {n.label}
              </Link>
            );
          })}
        </nav>

        <form role="search" onSubmit={submit} className="ml-auto hidden sm:block">
          <label htmlFor="site-search" className="sr-only">Film veya dizi ara</label>
          <input
            id="site-search"
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Film, dizi, kişi ara…"
            className="focus-ring w-56 rounded-md border border-line bg-ink-3 px-3 py-2 text-sm placeholder:text-muted/70 focus:w-72 transition-[width]"
          />
        </form>

        <Link href="/giris" className="focus-ring hidden rounded-md bg-brand px-4 py-2 text-sm font-semibold hover:bg-brand/90 sm:block">
          Giriş
        </Link>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label="Menüyü aç/kapat"
          className="focus-ring rounded p-2 lg:hidden"
        >
          <span className="block h-0.5 w-5 bg-fg" />
          <span className="mt-1.5 block h-0.5 w-5 bg-fg" />
        </button>
      </div>

      {open && (
        <div id="mobile-nav" className="border-t border-line px-4 pb-4 lg:hidden">
          <form role="search" onSubmit={submit} className="py-3">
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Ara…"
              className="focus-ring w-full rounded-md border border-line bg-ink-3 px-3 py-2 text-sm"
            />
          </form>
          <nav aria-label="Mobil menü" className="flex flex-col">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} onClick={() => setOpen(false)}
                    className="rounded px-2 py-2.5 text-sm text-muted hover:bg-ink-3 hover:text-fg">
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
