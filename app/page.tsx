import { Suspense } from "react";
import Row from "@/components/Row";
import { DEMO } from "@/lib/demo";
import { discover, trending } from "@/lib/tmdb";
import type { Title } from "@/lib/types";

export const revalidate = 3600;

async function Rows() {
  const [trend, movies, series, classics, scifi] = await Promise.all([
    trending(),
    discover("movie", { sort: "popularity.desc" }),
    discover("series"),
    discover("movie", { sort: "vote_count.desc", minVotes: 2000 }),
    discover("movie", { genre: 878 }),
  ]);

  if (!trend.length) {
    return (
      <>
        <p className="px-4 pb-4 pt-2 text-xs text-gold sm:px-6">
          TMDB anahtarı tanımlı değil — demo katalog gösteriliyor. <code>.env</code> dosyasına <code>TMDB_KEY</code> ekle.
        </p>
        <Row title="Kamu malı klasikler" items={DEMO} />
      </>
    );
  }

  const science: Title[] = scifi;
  return (
    <>
      <Row title="Bu hafta trend" items={trend} />
      <Row title="Filmler" items={movies} />
      <Row title="Diziler" items={series} />
      <Row title="Bilim kurgu" items={science} />
      <Row title="Zamanla sınanmış" items={classics} />
    </>
  );
}

export default function Home() {
  return (
    <div className="pt-6">
      <h1 className="mb-6 px-4 text-2xl font-black sm:px-6">Perde senin.</h1>
      <Suspense fallback={<p className="px-6 text-sm text-muted">Yükleniyor…</p>}>
        <Rows />
      </Suspense>
    </div>
  );
}
