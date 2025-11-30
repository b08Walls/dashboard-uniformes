'use client';

import { useEffect, useRef } from 'react';
import { useAppDispatch, useAppSelector } from './hooks';
import { selectEscuelas, setEscuelas } from './slices/escuelasSlice';
import { setProductos, setVariants } from './slices/productosSlice';
import { setTallas } from './slices/tallasSlice';
import { setSucursales } from './slices/sucursalesSlice';
import { setInventarios } from './slices/inventariosSlice';
import { setPedidos, setOrderItems } from './slices/pedidosSlice';
import { setUsuarios } from './slices/usuariosSlice';
import {
  mockEscuelas,
  mockProductos,
  mockVariantes,
  mockTallas,
  mockSucursales,
  mockInventarios,
  mockPedidos,
  mockOrderItems,
  mockUsuarios,
} from '@/lib/mock-data';

export function useInitializeStore() {
  const dispatch = useAppDispatch();
  const escuelas = useAppSelector(selectEscuelas);
  const initialized = useRef(false);

  useEffect(() => {
    // Solo inicializar una vez y si no hay datos
    if (!initialized.current && escuelas.length === 0) {
      initialized.current = true;

      dispatch(setEscuelas(mockEscuelas));
      dispatch(setProductos(mockProductos));
      dispatch(setVariants(mockVariantes));
      dispatch(setTallas(mockTallas));
      dispatch(setSucursales(mockSucursales));
      dispatch(setInventarios(mockInventarios));
      dispatch(setPedidos(mockPedidos));
      dispatch(setOrderItems(mockOrderItems));
      dispatch(setUsuarios(mockUsuarios));
    }
  }, [dispatch, escuelas.length]);
}
