import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { Branch, CreateBranchInput } from '@/lib/types';

interface SucursalesState {
  items: Branch[];
  loading: boolean;
  error: string | null;
}

const initialState: SucursalesState = {
  items: [],
  loading: false,
  error: null,
};

const sucursalesSlice = createSlice({
  name: 'sucursales',
  initialState,
  reducers: {
    setSucursales: (state, action: PayloadAction<Branch[]>) => {
      state.items = action.payload;
    },
    addSucursal: (state, action: PayloadAction<CreateBranchInput>) => {
      const newId = Math.max(0, ...state.items.map(s => s.id)) + 1;
      state.items.push({
        id: newId,
        ...action.payload,
      });
    },
    updateSucursal: (state, action: PayloadAction<Branch>) => {
      const index = state.items.findIndex(s => s.id === action.payload.id);
      if (index !== -1) {
        state.items[index] = action.payload;
      }
    },
    deleteSucursal: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter(s => s.id !== action.payload);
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
  setSucursales,
  addSucursal,
  updateSucursal,
  deleteSucursal,
  setLoading,
  setError,
} = sucursalesSlice.actions;

// Selectors
export const selectSucursales = (state: { sucursales: SucursalesState }) => state.sucursales.items;
export const selectSucursalById = (id: number) => (state: { sucursales: SucursalesState }) =>
  state.sucursales.items.find(s => s.id === id);
export const selectSucursalesLoading = (state: { sucursales: SucursalesState }) => state.sucursales.loading;
export const selectSucursalesError = (state: { sucursales: SucursalesState }) => state.sucursales.error;

export default sucursalesSlice.reducer;
