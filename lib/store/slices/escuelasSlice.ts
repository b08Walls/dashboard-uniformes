import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { School, CreateSchoolInput } from '@/lib/types';

interface EscuelasState {
  items: School[];
  loading: boolean;
  error: string | null;
}

const initialState: EscuelasState = {
  items: [],
  loading: false,
  error: null,
};

const escuelasSlice = createSlice({
  name: 'escuelas',
  initialState,
  reducers: {
    setEscuelas: (state, action: PayloadAction<School[]>) => {
      state.items = action.payload;
    },
    addEscuela: (state, action: PayloadAction<CreateSchoolInput>) => {
      const newId = Math.max(0, ...state.items.map(e => e.id)) + 1;
      state.items.push({
        id: newId,
        ...action.payload,
      });
    },
    updateEscuela: (state, action: PayloadAction<School>) => {
      const index = state.items.findIndex(e => e.id === action.payload.id);
      if (index !== -1) {
        state.items[index] = action.payload;
      }
    },
    deleteEscuela: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter(e => e.id !== action.payload);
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
  setEscuelas,
  addEscuela,
  updateEscuela,
  deleteEscuela,
  setLoading,
  setError,
} = escuelasSlice.actions;

// Selectors
export const selectEscuelas = (state: { escuelas: EscuelasState }) => state.escuelas.items;
export const selectEscuelaById = (id: number) => (state: { escuelas: EscuelasState }) =>
  state.escuelas.items.find(e => e.id === id);
export const selectEscuelasLoading = (state: { escuelas: EscuelasState }) => state.escuelas.loading;
export const selectEscuelasError = (state: { escuelas: EscuelasState }) => state.escuelas.error;

export default escuelasSlice.reducer;
