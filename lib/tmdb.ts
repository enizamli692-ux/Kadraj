import type { Title } from "./types";

const BASE = "https://api.themoviedb.org/3";
const KEY = process.env.TMDB_KEY;

type Raw = {
  id: number;
  title?: string;
  name?: string;
  original_title?: string;
  original_name?: string;
  release_date?: string;
  first_air_date?: string;
  poster_path: string | null;
  backdrop_path: string | null;
  overview?: string;
  vote_average?: number;
  genre_ids?: number[];
  adult?: boolean;
  media_type?: string;
};

const GENRES: Record<number, string> = {
  28: "Aksiyon", 12: "Macera", 16: "Animasyon", 35: "Komedi", 80: "Suç",
  99: "Belgesel", 18: "Dram", 10751: "Aile", 14: "Fantastik", 36: "Tarih",
  27: "Korku", 10402: "Müzik", 9648: "Gizem", 10749: "Romantik",
  878: "Bilim kurgu", 10770: "TV filmi", 53: "Gerilim", 10752: "Savaş", 37: "Vahşi Batı",
};

const toTitle = (r: Raw, kind: "movie" | "series"): Title => ({
  id: r.id,
  kind,
  titleTr: r.title ?? r.name ?? "",
  originalTitle: r.original_title ?? r.original_name ?? "",
  year: Number((r.release_date ?? r.first_air_date ?? "").slice(0, 4)) || null,
  posterPath: r.poster_path,
  backdropPath: r.backdrop_path,
  overviewTr: r.overview?.trim() || null,
  imdbRating: r.vote_average ? Math.round(r.vote_average * 10) / 10 : null,
  genres: (r.genre_ids ?? []).map((g) => GENRES[g]).filter(Boolean),
  isAdult: Boolean(r.adult),
});

async function tmdb<T>(path: string, params: Record<string, string> = {}): Promise<T | null> {
  if (!KEY) return null;
  const url = new URL(BASE + path);
  url.searchParams.set("language", "tr-TR");
  url.searchParams.set("region", "TR");
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);

  try {
    const res = await fetch(url, {
      headers: { Authorization: `Bearer ${KEY}`, accept: "application/json" },
      next: { revalidate: 21600 },
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export async function trending(): Promise<Title[]> {
  const d = await tmdb<{ results: Raw[] }>("/trending/all/week");
  return (d?.results ?? [])
    .filter((r) => r.media_type === "movie" || r.media_type === "tv")
    .map((r) => toTitle(r, r.media_type === "movie" ? "movie" : "series"))
    .filter((t) => t.posterPath);
}

export async function discover(
  kind: "movie" | "series",
  opts: { genre?: number; sort?: string; minVotes?: number } = {}
): Promise<Title[]> {
  const path = kind === "movie" ? "/discover/movie" : "/discover/tv";
  const params: Record<string, string> = {
    sort_by: opts.sort ?? "popularity.desc",
    "vote_count.gte": String(opts.minVotes ?? 50),
    include_adult: "false",
  };
  if (opts.genre) params.with_genres = String(opts.genre);

  const d = await tmdb<{ results: Raw[] }>(path, params);
  return (d?.results ?? []).map((r) => toTitle(r, kind)).filter((t) => t.posterPath);
}

export async function search(q: string): Promise<Title[]> {
  const d = await tmdb<{ results: Raw[] }>("/search/multi", { query: q, include_adult: "true" });
  return (d?.results ?? [])
    .filter((r) => r.media_type === "movie" || r.media_type === "tv")
    .map((r) => toTitle(r, r.media_type === "movie" ? "movie" : "series"))
    .filter((t) => t.posterPath);
}

export async function detail(kind: "movie" | "series", id: number) {
  const [tr, en] = await Promise.all([
    tmdb<any>(`/${kind === "movie" ? "movie" : "tv"}/${id}`, { append_to_response: "videos,credits" }),
    tmdb<any>(`/${kind === "movie" ? "movie" : "tv"}/${id}`, { language: "en-US" }),
  ]);
  if (!tr) return null;
  return { tr, originalTitle: en?.original_title ?? en?.original_name ?? tr.title ?? tr.name };
}
