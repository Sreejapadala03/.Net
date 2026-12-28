
export interface Show {
  id: number;
  name: string;
  image: {
    medium: string;
    original: string;
  } | null;
  language: string | null;
  genres: string[];
  rating: {
    average: number | null;
  };
  runtime: number | null;
  status: string | null;
  premiered: string | null;
  officialSite: string | null;
  summary: string | null;
  url: string;
}

export interface Episode {
  id: number;
  name: string;
  season: number;
  number: number | null;
  runtime: number | null;
  airdate: string | null;
  image: {
    medium: string;
    original: string;
  } | null;
  summary: string | null;
}
