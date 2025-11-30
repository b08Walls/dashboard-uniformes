// ===========================================
// Tipos base - Basado en docs/db_models
// ===========================================

// Escuela
export interface School {
  id: number;
  code: string;
  name: string;
}

// Producto (pertenece a una escuela)
export interface Product {
  id: number;
  schoolId: number;
  name: string;
  description: string;
}

// Talla
export interface Size {
  id: number;
  code: string;
  label: string;
}

// Variante de producto (producto + talla = SKU único)
export interface ProductVariant {
  id: number;
  productId: number;
  sizeId: number;
  variantSku: string;
  price: number;
}

// Sucursal
export interface Branch {
  id: number;
  name: string;
  code: string;
}

// Inventario (stock por sucursal y variante)
export interface Inventory {
  id: number;
  branchId: number;
  productVariantId: number;
  quantityOnHand: number;
  quantityReserved: number;
}

// Estado de pedido
export type OrderStatus = 'pendiente' | 'listo' | 'entregado' | 'cancelado';

// Tipo de entrega
export type DeliveryType = 'pickup' | 'envio';

// Pedido
export interface Order {
  id: number;
  schoolId: number;
  pickupBranchId?: number;
  shippingAddressId?: number;
  status: OrderStatus;
  deliveryType: DeliveryType;
  totalAmount: number;
  createdAt: string;
}

// Item de pedido
export interface OrderItem {
  id: number;
  orderId: number;
  productVariantId: number;
  quantity: number;
  unitPrice: number;
}

// Dirección de envío
export interface Address {
  id: number;
  name: string;
  line1: string;
  city: string;
  postalCode: string;
}

// Rol de usuario
export type UserRole = 'admin' | 'dependiente';

// Usuario interno
export interface User {
  id: number;
  email: string;
  name: string;
  role: UserRole;
  branchId?: number;
  active: boolean;
}

// ===========================================
// Tipos extendidos (con relaciones para UI)
// ===========================================

// Producto con sus variantes y nombre de escuela
export interface ProductWithVariants extends Product {
  schoolName?: string;
  variants: ProductVariant[];
}

// Variante con información de talla y producto
export interface ProductVariantWithDetails extends ProductVariant {
  sizeName?: string;
  sizeCode?: string;
  productName?: string;
}

// Inventario con detalles
export interface InventoryWithDetails extends Inventory {
  branchName?: string;
  productName?: string;
  variantSku?: string;
  sizeName?: string;
  availableQuantity: number; // quantityOnHand - quantityReserved
}

// Pedido con detalles
export interface OrderWithDetails extends Order {
  schoolName?: string;
  branchName?: string;
  items: OrderItemWithDetails[];
}

// Item de pedido con detalles
export interface OrderItemWithDetails extends OrderItem {
  productName?: string;
  variantSku?: string;
  sizeName?: string;
}

// Usuario con nombre de sucursal
export interface UserWithBranch extends User {
  branchName?: string;
}

// ===========================================
// Tipos para formularios
// ===========================================

export interface CreateSchoolInput {
  code: string;
  name: string;
}

export interface CreateProductInput {
  schoolId: number;
  name: string;
  description: string;
  variants: CreateProductVariantInput[];
}

export interface CreateProductVariantInput {
  sizeId: number;
  price: number;
}

export interface CreateSizeInput {
  code: string;
  label: string;
}

export interface CreateBranchInput {
  name: string;
  code: string;
}

export interface UpdateInventoryInput {
  id: number;
  quantityOnHand: number;
  quantityReserved: number;
}

export interface CreateUserInput {
  email: string;
  name: string;
  role: UserRole;
  branchId?: number;
}

export interface UpdateUserInput extends Partial<CreateUserInput> {
  id: number;
  active?: boolean;
}

// ===========================================
// Tipos para autenticación (mock)
// ===========================================

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}

export interface LoginCredentials {
  email: string;
  password: string;
}
