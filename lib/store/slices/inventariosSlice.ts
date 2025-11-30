import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { Inventory, UpdateInventoryInput } from '@/lib/types';

interface InventariosState {
  items: Inventory[];
  loading: boolean;
  error: string | null;
}

const initialState: InventariosState = {
  items: [],
  loading: false,
  error: null,
};

const inventariosSlice = createSlice({
  name: 'inventarios',
  initialState,
  reducers: {
    setInventarios: (state, action: PayloadAction<Inventory[]>) => {
      state.items = action.payload;
    },
    addInventario: (state, action: PayloadAction<Omit<Inventory, 'id'>>) => {
      const newId = Math.max(0, ...state.items.map(i => i.id)) + 1;
      state.items.push({
        id: newId,
        ...action.payload,
      });
    },
    updateInventario: (state, action: PayloadAction<UpdateInventoryInput>) => {
      const index = state.items.findIndex(i => i.id === action.payload.id);
      if (index !== -1) {
        state.items[index] = {
          ...state.items[index],
          quantityOnHand: action.payload.quantityOnHand,
          quantityReserved: action.payload.quantityReserved,
        };
      }
    },
    deleteInventario: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter(i => i.id !== action.payload);
    },
    adjustStock: (state, action: PayloadAction<{ id: number; adjustment: number }>) => {
      const index = state.items.findIndex(i => i.id === action.payload.id);
      if (index !== -1) {
        state.items[index].quantityOnHand += action.payload.adjustment;
      }
    },
    reserveStock: (state, action: PayloadAction<{ id: number; quantity: number }>) => {
      const index = state.items.findIndex(i => i.id === action.payload.id);
      if (index !== -1) {
        state.items[index].quantityReserved += action.payload.quantity;
      }
    },
    releaseReservedStock: (state, action: PayloadAction<{ id: number; quantity: number }>) => {
      const index = state.items.findIndex(i => i.id === action.payload.id);
      if (index !== -1) {
        state.items[index].quantityReserved = Math.max(
          0,
          state.items[index].quantityReserved - action.payload.quantity
        );
      }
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
  setInventarios,
  addInventario,
  updateInventario,
  deleteInventario,
  adjustStock,
  reserveStock,
  releaseReservedStock,
  setLoading,
  setError,
} = inventariosSlice.actions;

// Selectors
export const selectInventarios = (state: { inventarios: InventariosState }) => state.inventarios.items;
export const selectInventarioById = (id: number) => (state: { inventarios: InventariosState }) =>
  state.inventarios.items.find(i => i.id === id);
export const selectInventariosByBranchId = (branchId: number) => (state: { inventarios: InventariosState }) =>
  state.inventarios.items.filter(i => i.branchId === branchId);
export const selectInventariosByVariantId = (variantId: number) => (state: { inventarios: InventariosState }) =>
  state.inventarios.items.filter(i => i.productVariantId === variantId);
export const selectInventariosLoading = (state: { inventarios: InventariosState }) => state.inventarios.loading;
export const selectInventariosError = (state: { inventarios: InventariosState }) => state.inventarios.error;

// Selector para stock bajo (menos de 10 unidades disponibles)
export const selectLowStockInventarios = (state: { inventarios: InventariosState }) =>
  state.inventarios.items.filter(i => (i.quantityOnHand - i.quantityReserved) < 10);

export default inventariosSlice.reducer;
