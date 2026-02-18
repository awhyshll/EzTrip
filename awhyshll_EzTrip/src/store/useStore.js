import { create } from 'zustand';

export const useStore = create((set) => ({
  // Trip planning
  selectedDestinations: [],
  addDestination: (destination) => set((state) => ({
    selectedDestinations: [...state.selectedDestinations, destination]
  })),
  removeDestination: (id) => set((state) => ({
    selectedDestinations: state.selectedDestinations.filter(d => d.id !== id)
  })),
  clearDestinations: () => set({ selectedDestinations: [] }),
  
  // Filters
  filters: {
    budget: 'all',
    season: 'all',
    activities: [],
    duration: 'all'
  },
  setFilters: (newFilters) => set((state) => ({
    filters: { ...state.filters, ...newFilters }
  })),
  resetFilters: () => set({
    filters: {
      budget: 'all',
      season: 'all',
      activities: [],
      duration: 'all'
    }
  }),
  
  // Search
  searchQuery: '',
  setSearchQuery: (query) => set({ searchQuery: query }),
  
  // Favorites
  favorites: [],
  toggleFavorite: (destination) => set((state) => {
    const isFavorite = state.favorites.some(fav => fav.id === destination.id);
    return {
      favorites: isFavorite
        ? state.favorites.filter(fav => fav.id !== destination.id)
        : [...state.favorites, destination]
    };
  }),
}));
