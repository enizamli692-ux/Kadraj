import Image from "next/image";
import Link from "next/link";
import type { Title } from "@/lib/types";

export default function TitleCard({ t }: { t: Title }) {
  return (
    <Link
      href={`/${t.kind === "movie" ? "film" : "dizi"}/${t.id}`}
      className="focus-ring group relative block overflow-hidden rounded-lg bg-ink-2"
    >
      <div className="relative aspect-[2/3]">
        {t.posterPath ? (
          <Image
            src={`https://image.tmdb.org/t/p/w342${t.posterPath}`}
            alt={`${t.titleTr} afişi`}
            fill
            sizes="(max-width:640px) 50vw, (max-width:1024px) 33vw, 15vw"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.04]"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-gradient-to-br from-ink-3 to-ink p-3 text-center">
            <span className="text-xs font-semibold text-muted">{t.titleTr}</span>
          </div>
        )}

        {t.imdbRating !== null && (
          <span className="absolute left-2 top-2 rounded bg-black/75 px-1.5 py-0.5 text-[11px] font-bold text-gold">
            {t.imdbRating.toFixed(1)}
          </span>
        )}
        {t.isAdult && (
          <span className="absolute right-2 top-2 rounded bg-brand px-1.5 py-0.5 text-[10px] font-bold">18+</span>
        )}
      </div>
      <div className="p-2">
        <p className="line-clamp-1 text-[13px] font-medium">{t.titleTr}</p>
        <p className="text-[11px] text-muted">
          {t.year ?? "—"} {t.genres[0] ? `· ${t.genres[0]}` : ""}
        </p>
      </div>
    </Link>
  );
}
