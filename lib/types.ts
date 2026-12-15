export type Title = {
  id: number;
  kind: "movie" | "series";
  titleTr: string;
  originalTitle: string;
  year: number | null;
  posterPath: string | null;
  backdropPath: string | null;
  overviewTr: string | null;
  imdbRating: number | null;
  genres: string[];
  isAdult: boolean;
};
