# Plan: Admin Panel - Dashboard Uniformes

## Resumen
Implementar un panel administrativo funcional con mock data para el sistema de gestión de uniformes escolares. El panel permite gestionar escuelas, productos, tallas, sucursales, inventarios, pedidos y usuarios internos.

## Stack Tecnológico
- **Framework**: Next.js 16 (App Router)
- **UI**: shadcn/ui + Tailwind CSS v4
- **Estado**: Redux Toolkit (RTK)
- **Idioma UI**: Español

---

## Fase 1: Setup Inicial

**Estado**: ✅ Completado

### 1.1 Instalar dependencias
```bash
# shadcn/ui y dependencias
npx shadcn@latest init
npx shadcn@latest add button input table card dialog form label select tabs badge dropdown-menu avatar separator sheet toast

# Redux Toolkit
npm install @reduxjs/toolkit react-redux

# Iconos
npm install lucide-react
```

### 1.2 Estructura de carpetas
```
app/
├── (auth)/
│   └── login/page.tsx
├── (admin)/
│   ├── layout.tsx                 # Layout con sidebar
│   ├── dashboard/page.tsx
│   ├── escuelas/
│   │   ├── page.tsx               # Lista de escuelas
│   │   └── [id]/page.tsx          # Detalle escuela
│   ├── productos/
│   │   ├── page.tsx               # Lista (filtrable por escuela)
│   │   ├── nuevo/page.tsx         # Crear producto
│   │   └── [id]/page.tsx          # Detalle producto
│   ├── tallas/
│   │   ├── page.tsx               # Lista de tallas
│   │   └── nuevo/page.tsx         # Crear talla
│   ├── sucursales/
│   │   ├── page.tsx               # Lista de sucursales
│   │   ├── nuevo/page.tsx         # Crear sucursal
│   │   └── [id]/page.tsx          # Detalle sucursal
│   ├── inventarios/page.tsx       # Gestión de inventario
│   ├── pedidos/page.tsx           # Lista de pedidos
│   └── usuarios/page.tsx          # Gestión de usuarios
components/
├── layout/
│   ├── sidebar.tsx
│   ├── header.tsx
│   └── nav-item.tsx
├── ui/                            # shadcn components (auto-generated)
└── features/
    ├── escuelas/
    ├── productos/
    ├── tallas/
    ├── sucursales/
    ├── inventarios/
    ├── pedidos/
    └── usuarios/
lib/
├── store/
│   ├── index.ts                   # Store configuration
│   ├── hooks.ts                   # Typed hooks
│   └── slices/
│       ├── authSlice.ts
│       ├── escuelasSlice.ts
│       ├── productosSlice.ts
│       ├── tallasSlice.ts
│       ├── sucursalesSlice.ts
│       ├── inventariosSlice.ts
│       ├── pedidosSlice.ts
│       └── usuariosSlice.ts
├── mock-data/
│   ├── escuelas.ts
│   ├── productos.ts
│   ├── tallas.ts
│   ├── sucursales.ts
│   ├── inventarios.ts
│   ├── pedidos.ts
│   └── usuarios.ts
└── types/
    └── index.ts                   # TypeScript interfaces
```

---

## Fase 2: Tipos e Interfaces

**Estado**: ✅ Completado

### 2.1 Definir tipos base (lib/types/index.ts)
```typescript
// Basado en docs/db_models
export interface School {
  id: number;
  code: string;
  name: string;
}

export interface Product {
  id: number;
  schoolId: number;
  name: string;
  description: string;
}

export interface Size {
  id: number;
  code: string;
  label: string;
}

export interface ProductVariant {
  id: number;
  productId: number;
  sizeId: number;
  variantSku: string;
  price: number;
}

export interface Branch {
  id: number;
  name: string;
  code: string;
}

export interface Inventory {
  id: number;
  branchId: number;
  productVariantId: number;
  quantityOnHand: number;
  quantityReserved: number;
}

export interface Order {
  id: number;
  schoolId: number;
  pickupBranchId?: number;
  shippingAddressId?: number;
  status: 'pendiente' | 'listo' | 'entregado' | 'cancelado';
  deliveryType: 'pickup' | 'envio';
  totalAmount: number;
  createdAt: string;
}

export interface OrderItem {
  id: number;
  orderId: number;
  productVariantId: number;
  quantity: number;
  unitPrice: number;
}

export interface Address {
  id: number;
  name: string;
  line1: string;
  city: string;
  postalCode: string;
}

export interface User {
  id: number;
  email: string;
  name: string;
  role: 'admin' | 'dependiente';
  branchId?: number;
  active: boolean;
}
```

---

## Fase 3: Redux Store Setup

**Estado**: ✅ Completado

### 3.1 Configurar store con slices para cada entidad
- Cada slice contendrá: estado inicial con mock data, reducers para CRUD
- Usar `createSlice` de RTK
- Implementar selectors tipados

### 3.2 Provider wrapper
- Crear `providers.tsx` para envolver la app con Redux Provider
- Usar 'use client' para el provider

---

## Fase 4: Layout y Navegación

**Estado**: ✅ Completado

### 4.1 Admin Layout
- Sidebar colapsable con navegación
- Header con info de usuario y logout
- Breadcrumbs

### 4.2 Navegación (Sidebar)
```
Dashboard
Escuelas
Productos
Tallas
Sucursales
Inventarios
Pedidos
Usuarios
```

---

## Fase 5: Pantallas (Orden de Implementación)

**Estado**: ✅ Completado

### 5.1 Login (auth simulado)
- Form: email + password
- Mock: cualquier credencial válida
- Guardar user en Redux
- Redirect a /dashboard

### 5.2 Dashboard
- Cards con métricas: total escuelas, productos, pedidos pendientes, etc.
- Tabla de pedidos recientes
- Accesos rápidos

### 5.3 Escuelas
- **Lista**: Tabla con búsqueda, botón "Nueva Escuela" (modal)
- **Detalle**: Info de escuela + lista de productos asociados

### 5.4 Tallas
- **Lista**: Tabla simple con código y label
- **Crear**: Modal con form

### 5.5 Productos
- **Lista**: Tabla con filtro por escuela, búsqueda
- **Crear**: Form con selección de escuela, nombre, descripción, variantes (tallas + precios)
- **Detalle**: Info del producto + variantes

### 5.6 Sucursales
- **Lista**: Tabla con búsqueda
- **Crear**: Form con nombre y código
- **Detalle**: Info + inventario de esa sucursal

### 5.7 Inventarios
- Tabla con filtros: sucursal, producto
- Edición inline de cantidades
- Indicadores de stock bajo

### 5.8 Pedidos
- Tabla con filtros: estado, tipo entrega, escuela
- Acciones: marcar listo, marcar entregado, cancelar
- Detalle en modal/drawer con items

### 5.9 Usuarios
- Tabla de usuarios
- Crear/Editar usuario (modal)
- Asignar rol y sucursal
- Activar/Desactivar

---

## Fase 6: Mock Data

**Estado**: ✅ Completado

Crear datos de ejemplo realistas:
- 5 escuelas
- 3-5 productos por escuela con variantes
- 8 tallas estándar (XS, S, M, L, XL, XXL, etc.)
- 3 sucursales
- Inventario distribuido
- 10-15 pedidos en diferentes estados
- 5 usuarios (2 admin, 3 dependientes)

---

## Archivos Críticos a Crear/Modificar

1. `app/layout.tsx` - Agregar Redux Provider
2. `app/(admin)/layout.tsx` - Layout con sidebar
3. `lib/store/index.ts` - Configuración Redux
4. `lib/types/index.ts` - Interfaces TypeScript
5. `components/layout/sidebar.tsx` - Navegación principal
6. Cada página en `app/(admin)/*/page.tsx`

---

## Progreso

| Fase | Descripción | Estado |
|------|-------------|--------|
| 1 | Setup Inicial | ✅ Completado |
| 2 | Tipos e Interfaces | ✅ Completado |
| 3 | Redux Store Setup | ✅ Completado |
| 4 | Layout y Navegación | ✅ Completado |
| 5 | Pantallas | ✅ Completado |
| 6 | Mock Data | ✅ Completado |
