import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { User, CreateUserInput, UpdateUserInput } from '@/lib/types';

interface UsuariosState {
  items: User[];
  loading: boolean;
  error: string | null;
}

const initialState: UsuariosState = {
  items: [],
  loading: false,
  error: null,
};

const usuariosSlice = createSlice({
  name: 'usuarios',
  initialState,
  reducers: {
    setUsuarios: (state, action: PayloadAction<User[]>) => {
      state.items = action.payload;
    },
    addUsuario: (state, action: PayloadAction<CreateUserInput>) => {
      const newId = Math.max(0, ...state.items.map(u => u.id)) + 1;
      state.items.push({
        id: newId,
        ...action.payload,
        active: true,
      });
    },
    updateUsuario: (state, action: PayloadAction<UpdateUserInput>) => {
      const index = state.items.findIndex(u => u.id === action.payload.id);
      if (index !== -1) {
        state.items[index] = {
          ...state.items[index],
          ...action.payload,
        };
      }
    },
    deleteUsuario: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter(u => u.id !== action.payload);
    },
    toggleUsuarioActive: (state, action: PayloadAction<number>) => {
      const index = state.items.findIndex(u => u.id === action.payload);
      if (index !== -1) {
        state.items[index].active = !state.items[index].active;
      }
    },
    activateUsuario: (state, action: PayloadAction<number>) => {
      const index = state.items.findIndex(u => u.id === action.payload);
      if (index !== -1) {
        state.items[index].active = true;
      }
    },
    deactivateUsuario: (state, action: PayloadAction<number>) => {
      const index = state.items.findIndex(u => u.id === action.payload);
      if (index !== -1) {
        state.items[index].active = false;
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
  setUsuarios,
  addUsuario,
  updateUsuario,
  deleteUsuario,
  toggleUsuarioActive,
  activateUsuario,
  deactivateUsuario,
  setLoading,
  setError,
} = usuariosSlice.actions;

// Selectors
export const selectUsuarios = (state: { usuarios: UsuariosState }) => state.usuarios.items;
export const selectUsuarioById = (id: number) => (state: { usuarios: UsuariosState }) =>
  state.usuarios.items.find(u => u.id === id);
export const selectUsuariosByRole = (role: 'admin' | 'dependiente') => (state: { usuarios: UsuariosState }) =>
  state.usuarios.items.filter(u => u.role === role);
export const selectUsuariosByBranchId = (branchId: number) => (state: { usuarios: UsuariosState }) =>
  state.usuarios.items.filter(u => u.branchId === branchId);
export const selectActiveUsuarios = (state: { usuarios: UsuariosState }) =>
  state.usuarios.items.filter(u => u.active);
export const selectUsuariosLoading = (state: { usuarios: UsuariosState }) => state.usuarios.loading;
export const selectUsuariosError = (state: { usuarios: UsuariosState }) => state.usuarios.error;

export default usuariosSlice.reducer;
