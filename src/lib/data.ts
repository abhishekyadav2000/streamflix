import { Title, ContentRow } from "@/types";

// Sample movie data with placeholder images
export const titles: Title[] = [
  {
    id: "1",
    title: "The Last Horizon",
    type: "movie",
    year: 2025,
    rating: "PG-13",
    runtime: 142,
    genres: ["Sci-Fi", "Action", "Drama"],
    synopsis:
      "In a world where humanity's last hope lies beyond the stars, a crew of unlikely heroes embarks on a dangerous mission to find a new home for mankind. As they venture into the unknown, they discover that the greatest challenges lie not in space, but within themselves.",
    posterUrl: "https://picsum.photos/seed/movie1/300/450",
    backdropUrl: "https://picsum.photos/seed/movie1bg/1920/1080",
    cast: ["Emma Stone", "Ryan Gosling", "Idris Elba", "Zendaya"],
    director: "Denis Villeneuve",
    similarIds: ["2", "5", "8"],
  },
  {
    id: "2",
    title: "Midnight Echo",
    type: "movie",
    year: 2025,
    rating: "R",
    runtime: 118,
    genres: ["Thriller", "Mystery"],
    synopsis:
      "A detective with a troubled past must solve a series of cryptic murders that seem to mirror events from his own forgotten memories. The deeper he digs, the more he realizes the killer might be closer than he thinks.",
    posterUrl: "https://picsum.photos/seed/movie2/300/450",
    backdropUrl: "https://picsum.photos/seed/movie2bg/1920/1080",
    cast: ["Oscar Isaac", "Florence Pugh", "Michael B. Jordan"],
    director: "David Fincher",
    similarIds: ["1", "6", "9"],
  },
  {
    id: "3",
    title: "Neon Dreams",
    type: "series",
    year: 2024,
    rating: "TV-MA",
    runtime: 55,
    genres: ["Drama", "Sci-Fi"],
    synopsis:
      "In a cyberpunk metropolis where memories can be bought and sold, a underground hacker discovers a conspiracy that threatens to rewrite the fabric of reality itself.",
    posterUrl: "https://picsum.photos/seed/movie3/300/450",
    backdropUrl: "https://picsum.photos/seed/movie3bg/1920/1080",
    cast: ["Tom Holland", "Ana de Armas", "Ke Huy Quan"],
    seasons: 2,
    similarIds: ["4", "7", "10"],
  },
  {
    id: "4",
    title: "The Silent Kingdom",
    type: "movie",
    year: 2025,
    rating: "PG-13",
    runtime: 156,
    genres: ["Fantasy", "Adventure"],
    synopsis:
      "An exiled princess must unite the fractured kingdoms of a magical realm to defeat an ancient evil that threatens to plunge the world into eternal darkness.",
    posterUrl: "https://picsum.photos/seed/movie4/300/450",
    backdropUrl: "https://picsum.photos/seed/movie4bg/1920/1080",
    cast: ["Anya Taylor-Joy", "Timothée Chalamet", "Cate Blanchett"],
    director: "Guillermo del Toro",
    similarIds: ["3", "8", "11"],
  },
  {
    id: "5",
    title: "Code Zero",
    type: "movie",
    year: 2025,
    rating: "R",
    runtime: 131,
    genres: ["Action", "Thriller"],
    synopsis:
      "When a rogue AI takes control of the world's nuclear arsenals, a team of elite hackers and special forces operatives have 24 hours to prevent global annihilation.",
    posterUrl: "https://picsum.photos/seed/movie5/300/450",
    backdropUrl: "https://picsum.photos/seed/movie5bg/1920/1080",
    cast: ["John David Washington", "Margot Robbie", "Dev Patel"],
    director: "Christopher Nolan",
    similarIds: ["1", "2", "6"],
  },
  {
    id: "6",
    title: "Whispers in the Dark",
    type: "series",
    year: 2025,
    rating: "TV-MA",
    runtime: 48,
    genres: ["Horror", "Mystery"],
    synopsis:
      "A small coastal town is gripped by terror when residents begin experiencing shared nightmares that start bleeding into reality. A local journalist must uncover the town's dark secret before it's too late.",
    posterUrl: "https://picsum.photos/seed/movie6/300/450",
    backdropUrl: "https://picsum.photos/seed/movie6bg/1920/1080",
    cast: ["Jenna Ortega", "Pedro Pascal", "Viola Davis"],
    seasons: 1,
    similarIds: ["2", "9", "12"],
  },
  {
    id: "7",
    title: "The Art of Falling",
    type: "movie",
    year: 2024,
    rating: "PG-13",
    runtime: 124,
    genres: ["Romance", "Drama"],
    synopsis:
      "A world-renowned ballet dancer, forced to retire after an injury, finds unexpected love and a new purpose in life when she begins teaching dance to underprivileged children in her hometown.",
    posterUrl: "https://picsum.photos/seed/movie7/300/450",
    backdropUrl: "https://picsum.photos/seed/movie7bg/1920/1080",
    cast: ["Saoirse Ronan", "Paul Mescal", "Lupita Nyong'o"],
    director: "Greta Gerwig",
    similarIds: ["10", "13", "14"],
  },
  {
    id: "8",
    title: "Quantum Break",
    type: "series",
    year: 2025,
    rating: "TV-14",
    runtime: 52,
    genres: ["Sci-Fi", "Action"],
    synopsis:
      "After a quantum physics experiment goes wrong, a physicist gains the ability to manipulate time, but discovers that every change creates dangerous ripples across multiple timelines.",
    posterUrl: "https://picsum.photos/seed/movie8/300/450",
    backdropUrl: "https://picsum.photos/seed/movie8bg/1920/1080",
    cast: ["Jonathan Majors", "Hailee Steinfeld", "Oscar Isaac"],
    seasons: 3,
    similarIds: ["1", "3", "5"],
  },
  {
    id: "9",
    title: "The Last Laugh",
    type: "movie",
    year: 2025,
    rating: "R",
    runtime: 108,
    genres: ["Comedy", "Crime"],
    synopsis:
      "A retired comedian accidentally witnesses a mob hit and must use his wit and stage presence to stay one step ahead of both the criminals and the cops who think he's the killer.",
    posterUrl: "https://picsum.photos/seed/movie9/300/450",
    backdropUrl: "https://picsum.photos/seed/movie9bg/1920/1080",
    cast: ["Steve Carell", "Awkwafina", "Samuel L. Jackson"],
    director: "Taika Waititi",
    similarIds: ["2", "6", "15"],
  },
  {
    id: "10",
    title: "Echoes of Tomorrow",
    type: "movie",
    year: 2024,
    rating: "PG",
    runtime: 135,
    genres: ["Drama", "Family"],
    synopsis:
      "A grandmother receives mysterious letters from her future self, guiding her to mend broken family relationships and leave a lasting legacy for generations to come.",
    posterUrl: "https://picsum.photos/seed/movie10/300/450",
    backdropUrl: "https://picsum.photos/seed/movie10bg/1920/1080",
    cast: ["Meryl Streep", "Florence Pugh", "Timothée Chalamet"],
    director: "Céline Sciamma",
    similarIds: ["7", "13", "14"],
  },
  {
    id: "11",
    title: "Shadow Protocol",
    type: "series",
    year: 2025,
    rating: "TV-MA",
    runtime: 58,
    genres: ["Action", "Espionage"],
    synopsis:
      "An elite team of international spies must prevent World War III while navigating a web of double agents, each with their own hidden agendas.",
    posterUrl: "https://picsum.photos/seed/movie11/300/450",
    backdropUrl: "https://picsum.photos/seed/movie11bg/1920/1080",
    cast: ["Charlize Theron", "Henry Cavill", "Priyanka Chopra"],
    seasons: 2,
    similarIds: ["5", "6", "8"],
  },
  {
    id: "12",
    title: "The Deep Blue",
    type: "movie",
    year: 2025,
    rating: "PG-13",
    runtime: 128,
    genres: ["Adventure", "Thriller"],
    synopsis:
      "A marine biologist and her team discover an ancient underwater civilization, but their groundbreaking find attracts dangerous forces willing to kill for its secrets.",
    posterUrl: "https://picsum.photos/seed/movie12/300/450",
    backdropUrl: "https://picsum.photos/seed/movie12bg/1920/1080",
    cast: ["Zoe Saldaña", "Jason Momoa", "Kate Winslet"],
    director: "James Cameron",
    similarIds: ["1", "4", "8"],
  },
  {
    id: "13",
    title: "City of Stars",
    type: "movie",
    year: 2024,
    rating: "PG-13",
    runtime: 145,
    genres: ["Musical", "Drama"],
    synopsis:
      "In 1940s Hollywood, a struggling actress and a jazz musician fall in love while chasing their dreams, but success threatens to tear them apart.",
    posterUrl: "https://picsum.photos/seed/movie13/300/450",
    backdropUrl: "https://picsum.photos/seed/movie13bg/1920/1080",
    cast: ["Ariana Grande", "Jacob Elordi", "Jennifer Hudson"],
    director: "Damien Chazelle",
    similarIds: ["7", "10", "14"],
  },
  {
    id: "14",
    title: "The Wanderer",
    type: "series",
    year: 2025,
    rating: "TV-14",
    runtime: 50,
    genres: ["Western", "Drama"],
    synopsis:
      "A mysterious drifter arrives in a frontier town plagued by corruption and violence, bringing justice one bullet at a time while searching for redemption.",
    posterUrl: "https://picsum.photos/seed/movie14/300/450",
    backdropUrl: "https://picsum.photos/seed/movie14bg/1920/1080",
    cast: ["Mahershala Ali", "Rebecca Ferguson", "Jeff Bridges"],
    seasons: 1,
    similarIds: ["9", "11", "15"],
  },
  {
    id: "15",
    title: "Parallel Lives",
    type: "movie",
    year: 2025,
    rating: "PG-13",
    runtime: 118,
    genres: ["Sci-Fi", "Romance"],
    synopsis:
      "Two strangers discover they're living the same day in parallel universes, and the only way to communicate is through dreams. Their connection could save both worlds—or destroy them.",
    posterUrl: "https://picsum.photos/seed/movie15/300/450",
    backdropUrl: "https://picsum.photos/seed/movie15bg/1920/1080",
    cast: ["Andrew Garfield", "Daisy Ridley", "Tilda Swinton"],
    director: "Wong Kar-wai",
    similarIds: ["1", "3", "10"],
  },
];

export const contentRows: ContentRow[] = [
  {
    id: "trending",
    title: "Trending Now",
    titles: titles.slice(0, 6),
  },
  {
    id: "new-releases",
    title: "New Releases",
    titles: [...titles].reverse().slice(0, 6),
  },
  {
    id: "action",
    title: "Action & Adventure",
    titles: titles.filter(
      (t) => t.genres.includes("Action") || t.genres.includes("Adventure")
    ),
  },
  {
    id: "scifi",
    title: "Sci-Fi & Fantasy",
    titles: titles.filter(
      (t) => t.genres.includes("Sci-Fi") || t.genres.includes("Fantasy")
    ),
  },
  {
    id: "drama",
    title: "Critically Acclaimed Dramas",
    titles: titles.filter((t) => t.genres.includes("Drama")),
  },
  {
    id: "series",
    title: "Binge-Worthy Series",
    titles: titles.filter((t) => t.type === "series"),
  },
];

export const featuredTitle = titles[0];

export function getTitleById(id: string): Title | undefined {
  return titles.find((t) => t.id === id);
}

export function searchTitles(query: string): Title[] {
  const lowercaseQuery = query.toLowerCase();
  return titles.filter(
    (t) =>
      t.title.toLowerCase().includes(lowercaseQuery) ||
      t.genres.some((g) => g.toLowerCase().includes(lowercaseQuery)) ||
      t.cast.some((c) => c.toLowerCase().includes(lowercaseQuery))
  );
}

export function getSimilarTitles(title: Title): Title[] {
  if (!title.similarIds) return [];
  return title.similarIds
    .map((id) => getTitleById(id))
    .filter((t): t is Title => t !== undefined);
}
