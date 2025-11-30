import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import escuelasReducer from './slices/escuelasSlice';
import productosReducer from './slices/productosSlice';
import tallasReducer from './slices/tallasSlice';
import sucursalesReducer from './slices/sucursalesSlice';
import inventariosReducer from './slices/inventariosSlice';
import pedidosReducer from './slices/pedidosSlice';
import usuariosReducer from './slices/usuariosSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    escuelas: escuelasReducer,
    productos: productosReducer,
    tallas: tallasReducer,
    sucursales: sucursalesReducer,
    inventarios: inventariosReducer,
    pedidos: pedidosReducer,
    usuarios: usuariosReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
