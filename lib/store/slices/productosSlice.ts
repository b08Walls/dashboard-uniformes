import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { Product, ProductVariant, CreateProductInput } from '@/lib/types';

interface ProductosState {
  items: Product[];
  variants: ProductVariant[];
  loading: boolean;
  error: string | null;
}

const initialState: ProductosState = {
  items: [],
  variants: [],
  loading: false,
  error: null,
};

const productosSlice = createSlice({
  name: 'productos',
  initialState,
  reducers: {
    setProductos: (state, action: PayloadAction<Product[]>) => {
      state.items = action.payload;
    },
    setVariants: (state, action: PayloadAction<ProductVariant[]>) => {
      state.variants = action.payload;
    },
    addProducto: (state, action: PayloadAction<CreateProductInput>) => {
      const newProductId = Math.max(0, ...state.items.map(p => p.id)) + 1;
      const { variants, ...productData } = action.payload;

      // Agregar producto
      state.items.push({
        id: newProductId,
        ...productData,
      });

      // Agregar variantes
      let variantId = Math.max(0, ...state.variants.map(v => v.id)) + 1;
      variants.forEach(variant => {
        state.variants.push({
          id: variantId++,
          productId: newProductId,
          sizeId: variant.sizeId,
          variantSku: `SKU-${newProductId}-${variant.sizeId}`,
          price: variant.price,
        });
      });
    },
    updateProducto: (state, action: PayloadAction<Product>) => {
      const index = state.items.findIndex(p => p.id === action.payload.id);
      if (index !== -1) {
        state.items[index] = action.payload;
      }
    },
    deleteProducto: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter(p => p.id !== action.payload);
      state.variants = state.variants.filter(v => v.productId !== action.payload);
    },
    addVariant: (state, action: PayloadAction<Omit<ProductVariant, 'id'>>) => {
      const newId = Math.max(0, ...state.variants.map(v => v.id)) + 1;
      state.variants.push({
        id: newId,
        ...action.payload,
      });
    },
    updateVariant: (state, action: PayloadAction<ProductVariant>) => {
      const index = state.variants.findIndex(v => v.id === action.payload.id);
      if (index !== -1) {
        state.variants[index] = action.payload;
      }
    },
    deleteVariant: (state, action: PayloadAction<number>) => {
      state.variants = state.variants.filter(v => v.id !== action.payload);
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
  setProductos,
  setVariants,
  addProducto,
  updateProducto,
  deleteProducto,
  addVariant,
  updateVariant,
  deleteVariant,
  setLoading,
  setError,
} = productosSlice.actions;

// Selectors
export const selectProductos = (state: { productos: ProductosState }) => state.productos.items;
export const selectVariants = (state: { productos: ProductosState }) => state.productos.variants;
export const selectProductoById = (id: number) => (state: { productos: ProductosState }) =>
  state.productos.items.find(p => p.id === id);
export const selectVariantsByProductId = (productId: number) => (state: { productos: ProductosState }) =>
  state.productos.variants.filter(v => v.productId === productId);
export const selectProductosBySchoolId = (schoolId: number) => (state: { productos: ProductosState }) =>
  state.productos.items.filter(p => p.schoolId === schoolId);
export const selectProductosLoading = (state: { productos: ProductosState }) => state.productos.loading;
export const selectProductosError = (state: { productos: ProductosState }) => state.productos.error;

export default productosSlice.reducer;
