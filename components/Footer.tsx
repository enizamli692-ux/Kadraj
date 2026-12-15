import Link from "next/link";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-line px-4 py-10 text-sm text-muted sm:px-6">
      <div className="mx-auto flex max-w-[1600px] flex-col gap-6 sm:flex-row sm:justify-between">
        <div className="space-y-3">
          <Logo />
          <p className="max-w-xs text-xs leading-relaxed">
            Oynatılabilir kaynaklar kamu malı ve açık lisanslı arşivlerden gelir.
            Güncel yapımlar için yalnızca yasal izleme adresleri gösterilir.
          </p>
        </div>
        <nav aria-label="Alt menü" className="grid grid-cols-2 gap-x-10 gap-y-2 text-xs">
          <Link href="/filmler" className="hover:text-fg">Filmler</Link>
          <Link href="/diziler" className="hover:text-fg">Diziler</Link>
          <Link href="/anime" className="hover:text-fg">Anime</Link>
          <Link href="/belgesel" className="hover:text-fg">Belgesel</Link>
          <Link href="/18" className="hover:text-fg">18+</Link>
          <Link href="/hakkimizda" className="hover:text-fg">Hakkımızda</Link>
        </nav>
      </div>
      <p className="mx-auto mt-8 max-w-[1600px] text-[11px] text-muted/70">
        © {new Date().getFullYear()} KADRAJ · Film verileri TMDB'den alınır, TMDB tarafından onaylanmaz.
      </p>
    </footer>
  );
}
