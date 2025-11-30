import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { Order, OrderItem, OrderStatus } from '@/lib/types';

interface PedidosState {
  items: Order[];
  orderItems: OrderItem[];
  loading: boolean;
  error: string | null;
}

const initialState: PedidosState = {
  items: [],
  orderItems: [],
  loading: false,
  error: null,
};

const pedidosSlice = createSlice({
  name: 'pedidos',
  initialState,
  reducers: {
    setPedidos: (state, action: PayloadAction<Order[]>) => {
      state.items = action.payload;
    },
    setOrderItems: (state, action: PayloadAction<OrderItem[]>) => {
      state.orderItems = action.payload;
    },
    addPedido: (state, action: PayloadAction<Omit<Order, 'id'>>) => {
      const newId = Math.max(0, ...state.items.map(p => p.id)) + 1;
      state.items.push({
        id: newId,
        ...action.payload,
      });
    },
    updatePedidoStatus: (state, action: PayloadAction<{ id: number; status: OrderStatus }>) => {
      const index = state.items.findIndex(p => p.id === action.payload.id);
      if (index !== -1) {
        state.items[index].status = action.payload.status;
      }
    },
    markAsReady: (state, action: PayloadAction<number>) => {
      const index = state.items.findIndex(p => p.id === action.payload);
      if (index !== -1) {
        state.items[index].status = 'listo';
      }
    },
    markAsDelivered: (state, action: PayloadAction<number>) => {
      const index = state.items.findIndex(p => p.id === action.payload);
      if (index !== -1) {
        state.items[index].status = 'entregado';
      }
    },
    cancelPedido: (state, action: PayloadAction<number>) => {
      const index = state.items.findIndex(p => p.id === action.payload);
      if (index !== -1) {
        state.items[index].status = 'cancelado';
      }
    },
    deletePedido: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter(p => p.id !== action.payload);
      state.orderItems = state.orderItems.filter(oi => oi.orderId !== action.payload);
    },
    addOrderItem: (state, action: PayloadAction<Omit<OrderItem, 'id'>>) => {
      const newId = Math.max(0, ...state.orderItems.map(oi => oi.id)) + 1;
      state.orderItems.push({
        id: newId,
        ...action.payload,
      });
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
  setPedidos,
  setOrderItems,
  addPedido,
  updatePedidoStatus,
  markAsReady,
  markAsDelivered,
  cancelPedido,
  deletePedido,
  addOrderItem,
  setLoading,
  setError,
} = pedidosSlice.actions;

// Selectors
export const selectPedidos = (state: { pedidos: PedidosState }) => state.pedidos.items;
export const selectOrderItems = (state: { pedidos: PedidosState }) => state.pedidos.orderItems;
export const selectPedidoById = (id: number) => (state: { pedidos: PedidosState }) =>
  state.pedidos.items.find(p => p.id === id);
export const selectOrderItemsByPedidoId = (orderId: number) => (state: { pedidos: PedidosState }) =>
  state.pedidos.orderItems.filter(oi => oi.orderId === orderId);
export const selectPedidosByStatus = (status: OrderStatus) => (state: { pedidos: PedidosState }) =>
  state.pedidos.items.filter(p => p.status === status);
export const selectPedidosBySchoolId = (schoolId: number) => (state: { pedidos: PedidosState }) =>
  state.pedidos.items.filter(p => p.schoolId === schoolId);
export const selectPendingPedidos = (state: { pedidos: PedidosState }) =>
  state.pedidos.items.filter(p => p.status === 'pendiente');
export const selectPedidosLoading = (state: { pedidos: PedidosState }) => state.pedidos.loading;
export const selectPedidosError = (state: { pedidos: PedidosState }) => state.pedidos.error;

export default pedidosSlice.reducer;
