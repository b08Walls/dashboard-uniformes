import type {
  School,
  Product,
  Size,
  ProductVariant,
  Branch,
  Inventory,
  Order,
  OrderItem,
  User,
} from '@/lib/types';

// Escuelas
export const mockEscuelas: School[] = [
  { id: 1, code: 'ESC001', name: 'Colegio San José' },
  { id: 2, code: 'ESC002', name: 'Instituto Tecnológico Regional' },
  { id: 3, code: 'ESC003', name: 'Escuela Primaria Benito Juárez' },
  { id: 4, code: 'ESC004', name: 'Preparatoria Nacional' },
  { id: 5, code: 'ESC005', name: 'Colegio María Montessori' },
];

// Tallas
export const mockTallas: Size[] = [
  { id: 1, code: 'XS', label: 'Extra Chica' },
  { id: 2, code: 'S', label: 'Chica' },
  { id: 3, code: 'M', label: 'Mediana' },
  { id: 4, code: 'L', label: 'Grande' },
  { id: 5, code: 'XL', label: 'Extra Grande' },
  { id: 6, code: 'XXL', label: 'Doble Extra Grande' },
  { id: 7, code: '4', label: 'Talla 4 (Niños)' },
  { id: 8, code: '6', label: 'Talla 6 (Niños)' },
  { id: 9, code: '8', label: 'Talla 8 (Niños)' },
  { id: 10, code: '10', label: 'Talla 10 (Niños)' },
];

// Productos
export const mockProductos: Product[] = [
  { id: 1, schoolId: 1, name: 'Playera Polo Blanca', description: 'Playera polo de algodón color blanco con escudo bordado' },
  { id: 2, schoolId: 1, name: 'Pantalón Azul Marino', description: 'Pantalón de vestir azul marino' },
  { id: 3, schoolId: 1, name: 'Suéter Escolar', description: 'Suéter cerrado color vino con escudo' },
  { id: 4, schoolId: 2, name: 'Camisa Blanca', description: 'Camisa de vestir blanca manga larga' },
  { id: 5, schoolId: 2, name: 'Falda Tableada', description: 'Falda tableada gris oxford' },
  { id: 6, schoolId: 2, name: 'Corbata Institucional', description: 'Corbata con colores institucionales' },
  { id: 7, schoolId: 3, name: 'Playera Deportiva', description: 'Playera deportiva de poliéster' },
  { id: 8, schoolId: 3, name: 'Short Deportivo', description: 'Short deportivo azul rey' },
  { id: 9, schoolId: 4, name: 'Chaleco Escolar', description: 'Chaleco de lana color gris' },
  { id: 10, schoolId: 4, name: 'Blusa Blanca', description: 'Blusa blanca manga corta para dama' },
  { id: 11, schoolId: 5, name: 'Jumper Escolar', description: 'Jumper a cuadros azul y gris' },
  { id: 12, schoolId: 5, name: 'Calcetas Escolares', description: 'Calcetas blancas hasta la rodilla' },
];

// Variantes de productos
export const mockVariantes: ProductVariant[] = [
  // Playera Polo Blanca (producto 1)
  { id: 1, productId: 1, sizeId: 2, variantSku: 'SKU-001-S', price: 250 },
  { id: 2, productId: 1, sizeId: 3, variantSku: 'SKU-001-M', price: 250 },
  { id: 3, productId: 1, sizeId: 4, variantSku: 'SKU-001-L', price: 270 },
  { id: 4, productId: 1, sizeId: 5, variantSku: 'SKU-001-XL', price: 290 },
  // Pantalón Azul Marino (producto 2)
  { id: 5, productId: 2, sizeId: 2, variantSku: 'SKU-002-S', price: 350 },
  { id: 6, productId: 2, sizeId: 3, variantSku: 'SKU-002-M', price: 350 },
  { id: 7, productId: 2, sizeId: 4, variantSku: 'SKU-002-L', price: 380 },
  // Suéter Escolar (producto 3)
  { id: 8, productId: 3, sizeId: 2, variantSku: 'SKU-003-S', price: 450 },
  { id: 9, productId: 3, sizeId: 3, variantSku: 'SKU-003-M', price: 450 },
  { id: 10, productId: 3, sizeId: 4, variantSku: 'SKU-003-L', price: 480 },
  // Camisa Blanca (producto 4)
  { id: 11, productId: 4, sizeId: 2, variantSku: 'SKU-004-S', price: 280 },
  { id: 12, productId: 4, sizeId: 3, variantSku: 'SKU-004-M', price: 280 },
  { id: 13, productId: 4, sizeId: 4, variantSku: 'SKU-004-L', price: 300 },
  // Falda Tableada (producto 5)
  { id: 14, productId: 5, sizeId: 2, variantSku: 'SKU-005-S', price: 320 },
  { id: 15, productId: 5, sizeId: 3, variantSku: 'SKU-005-M', price: 320 },
  // Playera Deportiva (producto 7)
  { id: 16, productId: 7, sizeId: 7, variantSku: 'SKU-007-4', price: 180 },
  { id: 17, productId: 7, sizeId: 8, variantSku: 'SKU-007-6', price: 180 },
  { id: 18, productId: 7, sizeId: 9, variantSku: 'SKU-007-8', price: 200 },
  { id: 19, productId: 7, sizeId: 10, variantSku: 'SKU-007-10', price: 200 },
  // Short Deportivo (producto 8)
  { id: 20, productId: 8, sizeId: 7, variantSku: 'SKU-008-4', price: 150 },
  { id: 21, productId: 8, sizeId: 8, variantSku: 'SKU-008-6', price: 150 },
  { id: 22, productId: 8, sizeId: 9, variantSku: 'SKU-008-8', price: 170 },
];

// Sucursales
export const mockSucursales: Branch[] = [
  { id: 1, code: 'SUC001', name: 'Sucursal Centro' },
  { id: 2, code: 'SUC002', name: 'Sucursal Norte' },
  { id: 3, code: 'SUC003', name: 'Sucursal Sur' },
];

// Inventario
export const mockInventarios: Inventory[] = [
  // Sucursal Centro
  { id: 1, branchId: 1, productVariantId: 1, quantityOnHand: 50, quantityReserved: 5 },
  { id: 2, branchId: 1, productVariantId: 2, quantityOnHand: 45, quantityReserved: 3 },
  { id: 3, branchId: 1, productVariantId: 3, quantityOnHand: 30, quantityReserved: 2 },
  { id: 4, branchId: 1, productVariantId: 5, quantityOnHand: 25, quantityReserved: 0 },
  { id: 5, branchId: 1, productVariantId: 6, quantityOnHand: 20, quantityReserved: 1 },
  { id: 6, branchId: 1, productVariantId: 8, quantityOnHand: 15, quantityReserved: 0 },
  // Sucursal Norte
  { id: 7, branchId: 2, productVariantId: 1, quantityOnHand: 35, quantityReserved: 2 },
  { id: 8, branchId: 2, productVariantId: 2, quantityOnHand: 40, quantityReserved: 5 },
  { id: 9, branchId: 2, productVariantId: 11, quantityOnHand: 8, quantityReserved: 0 },
  { id: 10, branchId: 2, productVariantId: 12, quantityOnHand: 12, quantityReserved: 1 },
  { id: 11, branchId: 2, productVariantId: 16, quantityOnHand: 5, quantityReserved: 2 },
  // Sucursal Sur
  { id: 12, branchId: 3, productVariantId: 1, quantityOnHand: 60, quantityReserved: 10 },
  { id: 13, branchId: 3, productVariantId: 3, quantityOnHand: 25, quantityReserved: 0 },
  { id: 14, branchId: 3, productVariantId: 14, quantityOnHand: 18, quantityReserved: 3 },
  { id: 15, branchId: 3, productVariantId: 20, quantityOnHand: 3, quantityReserved: 1 },
];

// Pedidos
export const mockPedidos: Order[] = [
  { id: 1, schoolId: 1, pickupBranchId: 1, status: 'pendiente', deliveryType: 'pickup', totalAmount: 1250, createdAt: '2024-01-15T10:30:00Z' },
  { id: 2, schoolId: 1, pickupBranchId: 2, status: 'listo', deliveryType: 'pickup', totalAmount: 890, createdAt: '2024-01-14T14:20:00Z' },
  { id: 3, schoolId: 2, shippingAddressId: 1, status: 'pendiente', deliveryType: 'envio', totalAmount: 2100, createdAt: '2024-01-15T09:00:00Z' },
  { id: 4, schoolId: 2, pickupBranchId: 1, status: 'entregado', deliveryType: 'pickup', totalAmount: 560, createdAt: '2024-01-10T11:45:00Z' },
  { id: 5, schoolId: 3, pickupBranchId: 3, status: 'pendiente', deliveryType: 'pickup', totalAmount: 730, createdAt: '2024-01-15T16:00:00Z' },
  { id: 6, schoolId: 3, shippingAddressId: 2, status: 'listo', deliveryType: 'envio', totalAmount: 1580, createdAt: '2024-01-13T08:30:00Z' },
  { id: 7, schoolId: 4, pickupBranchId: 2, status: 'cancelado', deliveryType: 'pickup', totalAmount: 450, createdAt: '2024-01-12T13:15:00Z' },
  { id: 8, schoolId: 4, pickupBranchId: 1, status: 'entregado', deliveryType: 'pickup', totalAmount: 980, createdAt: '2024-01-08T10:00:00Z' },
  { id: 9, schoolId: 5, shippingAddressId: 3, status: 'pendiente', deliveryType: 'envio', totalAmount: 1820, createdAt: '2024-01-15T12:00:00Z' },
  { id: 10, schoolId: 5, pickupBranchId: 3, status: 'listo', deliveryType: 'pickup', totalAmount: 640, createdAt: '2024-01-14T17:30:00Z' },
  { id: 11, schoolId: 1, pickupBranchId: 1, status: 'pendiente', deliveryType: 'pickup', totalAmount: 350, createdAt: '2024-01-15T18:00:00Z' },
  { id: 12, schoolId: 2, shippingAddressId: 1, status: 'entregado', deliveryType: 'envio', totalAmount: 1200, createdAt: '2024-01-05T09:30:00Z' },
];

// Items de pedidos
export const mockOrderItems: OrderItem[] = [
  // Pedido 1
  { id: 1, orderId: 1, productVariantId: 1, quantity: 2, unitPrice: 250 },
  { id: 2, orderId: 1, productVariantId: 5, quantity: 2, unitPrice: 350 },
  { id: 3, orderId: 1, productVariantId: 8, quantity: 1, unitPrice: 450 },
  // Pedido 2
  { id: 4, orderId: 2, productVariantId: 2, quantity: 2, unitPrice: 250 },
  { id: 5, orderId: 2, productVariantId: 6, quantity: 1, unitPrice: 380 },
  // Pedido 3
  { id: 6, orderId: 3, productVariantId: 11, quantity: 3, unitPrice: 280 },
  { id: 7, orderId: 3, productVariantId: 14, quantity: 2, unitPrice: 320 },
  { id: 8, orderId: 3, productVariantId: 13, quantity: 2, unitPrice: 300 },
  // Pedido 5
  { id: 9, orderId: 5, productVariantId: 16, quantity: 2, unitPrice: 180 },
  { id: 10, orderId: 5, productVariantId: 20, quantity: 2, unitPrice: 150 },
  { id: 11, orderId: 5, productVariantId: 17, quantity: 1, unitPrice: 180 },
];

// Usuarios
export const mockUsuarios: User[] = [
  { id: 1, email: 'admin@uniformes.com', name: 'Carlos Administrador', role: 'admin', active: true },
  { id: 2, email: 'maria@uniformes.com', name: 'María García', role: 'admin', active: true },
  { id: 3, email: 'juan@uniformes.com', name: 'Juan Pérez', role: 'dependiente', branchId: 1, active: true },
  { id: 4, email: 'ana@uniformes.com', name: 'Ana López', role: 'dependiente', branchId: 2, active: true },
  { id: 5, email: 'pedro@uniformes.com', name: 'Pedro Martínez', role: 'dependiente', branchId: 3, active: false },
];
