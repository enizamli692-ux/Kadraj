import type { Title } from "./types";

// TMDB anahtarı yokken kullanılan gerçek kamu malı filmler (archive.org'da mevcut)
export const DEMO: Title[] = [
  { id: 19, kind: "movie", titleTr: "Metropolis", originalTitle: "Metropolis", year: 1927, posterPath: null, backdropPath: null, overviewTr: "Geleceğin sınıf bölünmüş şehrinde geçen sessiz bilim kurgu başyapıtı.", imdbRating: 8.3, genres: ["Bilim kurgu", "Dram"], isAdult: false },
  { id: 20, kind: "movie", titleTr: "Nosferatu", originalTitle: "Nosferatu", year: 1922, posterPath: null, backdropPath: null, overviewTr: "Alman ekspresyonist sinemasının ilk vampir filmi.", imdbRating: 7.9, genres: ["Korku"], isAdult: false },
  { id: 21, kind: "movie", titleTr: "The General", originalTitle: "The General", year: 1926, posterPath: null, backdropPath: null, overviewTr: "Buster Keaton'dan tren kovalamacalı sessiz komedi klasiği.", imdbRating: 8.1, genres: ["Komedi", "Aksiyon"], isAdult: false },
  { id: 22, kind: "movie", titleTr: "Night of the Living Dead", originalTitle: "Night of the Living Dead", year: 1968, posterPath: null, backdropPath: null, overviewTr: "Modern zombi filminin atası.", imdbRating: 7.8, genres: ["Korku"], isAdult: false },
  { id: 23, kind: "movie", titleTr: "Charade", originalTitle: "Charade", year: 1963, posterPath: null, backdropPath: null, overviewTr: "Cary Grant ve Audrey Hepburn'lü gerilim komedisi.", imdbRating: 7.9, genres: ["Gerilim", "Komedi"], isAdult: false },
  { id: 24, kind: "movie", titleTr: "His Girl Friday", originalTitle: "His Girl Friday", year: 1940, posterPath: null, backdropPath: null, overviewTr: "Hızlı diyaloglu haber odası komedisi.", imdbRating: 7.8, genres: ["Komedi"], isAdult: false },
  { id: 25, kind: "movie", titleTr: "Plan 9 from Outer Space", originalTitle: "Plan 9 from Outer Space", year: 1959, posterPath: null, backdropPath: null, overviewTr: "Ed Wood'un kült B-filmi.", imdbRating: 3.9, genres: ["Bilim kurgu"], isAdult: false },
  { id: 26, kind: "movie", titleTr: "The Kid", originalTitle: "The Kid", year: 1921, posterPath: null, backdropPath: null, overviewTr: "Chaplin'in çocuk ve sokak hikâyesi.", imdbRating: 8.2, genres: ["Komedi", "Dram"], isAdult: false },
];
