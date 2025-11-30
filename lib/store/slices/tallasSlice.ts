import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { Size, CreateSizeInput } from '@/lib/types';

interface TallasState {
  items: Size[];
  loading: boolean;
  error: string | null;
}

const initialState: TallasState = {
  items: [],
  loading: false,
  error: null,
};

const tallasSlice = createSlice({
  name: 'tallas',
  initialState,
  reducers: {
    setTallas: (state, action: PayloadAction<Size[]>) => {
      state.items = action.payload;
    },
    addTalla: (state, action: PayloadAction<CreateSizeInput>) => {
      const newId = Math.max(0, ...state.items.map(t => t.id)) + 1;
      state.items.push({
        id: newId,
        ...action.payload,
      });
    },
    updateTalla: (state, action: PayloadAction<Size>) => {
      const index = state.items.findIndex(t => t.id === action.payload.id);
      if (index !== -1) {
        state.items[index] = action.payload;
      }
    },
    deleteTalla: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter(t => t.id !== action.payload);
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

export const {
  setTallas,
  addTalla,
  updateTalla,
  deleteTalla,
  setLoading,
  setError,
} = tallasSlice.actions;

// Selectors
export const selectTallas = (state: { tallas: TallasState }) => state.tallas.items;
export const selectTallaById = (id: number) => (state: { tallas: TallasState }) =>
  state.tallas.items.find(t => t.id === id);
export const selectTallasLoading = (state: { tallas: TallasState }) => state.tallas.loading;
export const selectTallasError = (state: { tallas: TallasState }) => state.tallas.error;

export default tallasSlice.reducer;
