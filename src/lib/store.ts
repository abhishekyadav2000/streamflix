import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Title } from "@/types";

interface AppState {
  // Modal state
  selectedTitle: Title | null;
  isModalOpen: boolean;
  openModal: (title: Title) => void;
  closeModal: () => void;

  // My List (Watchlist)
  myList: Title[];
  addToList: (title: Title) => void;
  removeFromList: (id: string) => void;
  isInList: (id: string) => boolean;

  // Search
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  isSearchOpen: boolean;
  setSearchOpen: (open: boolean) => void;

  // Continue Watching
  continueWatching: { titleId: string; progress: number }[];
  updateProgress: (titleId: string, progress: number) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Modal
      selectedTitle: null,
      isModalOpen: false,
      openModal: (title) => set({ selectedTitle: title, isModalOpen: true }),
      closeModal: () => set({ isModalOpen: false }),

      // My List
      myList: [],
      addToList: (title) =>
        set((state) => ({
          myList: state.myList.some((t) => t.id === title.id)
            ? state.myList
            : [...state.myList, title],
        })),
      removeFromList: (id) =>
        set((state) => ({
          myList: state.myList.filter((t) => t.id !== id),
        })),
      isInList: (id) => get().myList.some((t) => t.id === id),

      // Search
      searchQuery: "",
      setSearchQuery: (query) => set({ searchQuery: query }),
      isSearchOpen: false,
      setSearchOpen: (open) => set({ isSearchOpen: open }),

      // Continue Watching
      continueWatching: [],
      updateProgress: (titleId, progress) =>
        set((state) => {
          const existing = state.continueWatching.find(
            (c) => c.titleId === titleId
          );
          if (existing) {
            return {
              continueWatching: state.continueWatching.map((c) =>
                c.titleId === titleId ? { ...c, progress } : c
              ),
            };
          }
          return {
            continueWatching: [...state.continueWatching, { titleId, progress }],
          };
        }),
    }),
    {
      name: "streamflix-storage",
      partialize: (state) => ({
        myList: state.myList,
        continueWatching: state.continueWatching,
      }),
    }
  )
);
