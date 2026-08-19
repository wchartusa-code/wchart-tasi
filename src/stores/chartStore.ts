import { create } from 'zustand';

interface ChartState {
  selectedSymbol: string;
  searchQuery: string;
  timeframe: '1D' | '1W' | '1M';
  setSelectedSymbol: (symbol: string) => void;
  setSearchQuery: (query: string) => void;
  setTimeframe: (tf: '1D' | '1W' | '1M') => void;
}

export const useChartStore = create<ChartState>((set) => ({
  selectedSymbol: '2222',
  searchQuery: '',
  timeframe: '1D',
  setSelectedSymbol: (symbol) => set({ selectedSymbol: symbol }),
  setSearchQuery: (query) => set({ searchQuery: query }),
  setTimeframe: (tf) => set({ timeframe: tf }),
}));
