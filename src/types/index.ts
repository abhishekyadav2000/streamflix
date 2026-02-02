export interface Title {
  id: string;
  title: string;
  type: "movie" | "series";
  year: number;
  rating: string;
  runtime: number; // in minutes
  genres: string[];
  synopsis: string;
  posterUrl: string;
  backdropUrl: string;
  trailerUrl?: string;
  logoUrl?: string;
  cast: string[];
  director?: string;
  similarIds?: string[];
  seasons?: number;
  episodes?: Episode[];
}

export interface Episode {
  id: string;
  season: number;
  episode: number;
  title: string;
  synopsis: string;
  runtime: number;
  thumbnailUrl: string;
}

export interface ContentRow {
  id: string;
  title: string;
  titles: Title[];
}

export interface User {
  id: string;
  email: string;
  name: string;
  avatarUrl?: string;
}
