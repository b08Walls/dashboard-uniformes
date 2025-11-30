'use client';

import { useState } from 'react';
import { useInitializeStore } from '@/lib/store/useInitializeStore';
import { useAppSelector, useAppDispatch } from '@/lib/store/hooks';
import {
  selectPedidos,
  selectOrderItems,
  markAsReady,
  markAsDelivered,
  cancelPedido,
} from '@/lib/store/slices/pedidosSlice';
import { selectEscuelas } from '@/lib/store/slices/escuelasSlice';
import { selectSucursales } from '@/lib/store/slices/sucursalesSlice';
import { selectVariants, selectProductos } from '@/lib/store/slices/productosSlice';
import { selectTallas } from '@/lib/store/slices/tallasSlice';
import type { Order, OrderStatus } from '@/lib/types';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Package,
  Truck,
  Store,
  MoreHorizontal,
  CheckCircle,
  XCircle,
  Eye,
  Clock,
  PackageCheck,
} from 'lucide-react';
import { toast } from 'sonner';

export default function PedidosPage() {
  useInitializeStore();

  const pedidos = useAppSelector(selectPedidos);
  const orderItems = useAppSelector(selectOrderItems);
  const escuelas = useAppSelector(selectEscuelas);
  const sucursales = useAppSelector(selectSucursales);
  const variants = useAppSelector(selectVariants);
  const productos = useAppSelector(selectProductos);
  const tallas = useAppSelector(selectTallas);
  const dispatch = useAppDispatch();

  const [statusFilter, setStatusFilter] = useState('');
  const [deliveryFilter, setDeliveryFilter] = useState('');
  const [escuelaFilter, setEscuelaFilter] = useState('');
  const [selectedPedido, setSelectedPedido] = useState<Order | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);

  const getEscuelaName = (schoolId: number) => {
    return escuelas.find((e) => e.id === schoolId)?.name || 'Desconocida';
  };

  const getSucursalName = (branchId?: number) => {
    if (!branchId) return '-';
    return sucursales.find((s) => s.id === branchId)?.name || 'Desconocida';
  };

  const getProductInfo = (variantId: number) => {
    const variant = variants.find((v) => v.id === variantId);
    if (!variant) return { name: 'Desconocido', sku: '?', talla: '?' };

    const producto = productos.find((p) => p.id === variant.productId);
    const talla = tallas.find((t) => t.id === variant.sizeId);

    return {
      name: producto?.name || 'Desconocido',
      sku: variant.variantSku,
      talla: talla?.code || '?',
      price: variant.price,
    };
  };

  const filteredPedidos = pedidos.filter((pedido) => {
    const matchesStatus = !statusFilter || statusFilter === 'all' || pedido.status === statusFilter;
    const matchesDelivery =
      !deliveryFilter || deliveryFilter === 'all' || pedido.deliveryType === deliveryFilter;
    const matchesEscuela =
      !escuelaFilter || escuelaFilter === 'all' || pedido.schoolId === parseInt(escuelaFilter);
    return matchesStatus && matchesDelivery && matchesEscuela;
  });

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-MX', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getStatusBadge = (status: OrderStatus) => {
    const statusConfig = {
      pendiente: { label: 'Pendiente', variant: 'secondary' as const, icon: Clock },
      listo: { label: 'Listo', variant: 'default' as const, icon: PackageCheck },
      entregado: { label: 'Entregado', variant: 'outline' as const, icon: CheckCircle },
      cancelado: { label: 'Cancelado', variant: 'destructive' as const, icon: XCircle },
    };
    const config = statusConfig[status];
    const Icon = config.icon;
    return (
      <Badge variant={config.variant} className="gap-1">
        <Icon className="h-3 w-3" />
        {config.label}
      </Badge>
    );
  };

  const getDeliveryBadge = (deliveryType: string) => {
    if (deliveryType === 'pickup') {
      return (
        <Badge variant="outline" className="gap-1">
          <Store className="h-3 w-3" />
          Recoger en tienda
        </Badge>
      );
    }
    return (
      <Badge variant="outline" className="gap-1">
        <Truck className="h-3 w-3" />
        Envío
      </Badge>
    );
  };

  const handleViewDetails = (pedido: Order) => {
    setSelectedPedido(pedido);
    setSheetOpen(true);
  };

  const handleMarkAsReady = (id: number) => {
    dispatch(markAsReady(id));
    toast.success('Pedido marcado como listo');
  };

  const handleMarkAsDelivered = (id: number) => {
    dispatch(markAsDelivered(id));
    toast.success('Pedido marcado como entregado');
  };

  const handleCancel = (id: number) => {
    if (confirm('¿Estás seguro de cancelar este pedido?')) {
      dispatch(cancelPedido(id));
      toast.success('Pedido cancelado');
    }
  };

  const getPedidoItems = (orderId: number) => {
    return orderItems.filter((item) => item.orderId === orderId);
  };

  // Stats
  const pendientes = pedidos.filter((p) => p.status === 'pendiente').length;
  const listos = pedidos.filter((p) => p.status === 'listo').length;
  const entregados = pedidos.filter((p) => p.status === 'entregado').length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Pedidos</h1>
        <p className="text-muted-foreground">Gestiona y da seguimiento a los pedidos</p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Pedidos</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{pedidos.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pendientes</CardTitle>
            <Clock className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{pendientes}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Listos</CardTitle>
            <PackageCheck className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{listos}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Entregados</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{entregados}</div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-4">
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Estado" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos los estados</SelectItem>
            <SelectItem value="pendiente">Pendiente</SelectItem>
            <SelectItem value="listo">Listo</SelectItem>
            <SelectItem value="entregado">Entregado</SelectItem>
            <SelectItem value="cancelado">Cancelado</SelectItem>
          </SelectContent>
        </Select>

        <Select value={deliveryFilter} onValueChange={setDeliveryFilter}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Tipo de entrega" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos los tipos</SelectItem>
            <SelectItem value="pickup">Recoger en tienda</SelectItem>
            <SelectItem value="envio">Envío</SelectItem>
          </SelectContent>
        </Select>

        <Select value={escuelaFilter} onValueChange={setEscuelaFilter}>
          <SelectTrigger className="w-[200px]">
            <SelectValue placeholder="Escuela" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas las escuelas</SelectItem>
            {escuelas.map((escuela) => (
              <SelectItem key={escuela.id} value={escuela.id.toString()}>
                {escuela.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Table */}
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[80px]">ID</TableHead>
              <TableHead>Escuela</TableHead>
              <TableHead>Tipo Entrega</TableHead>
              <TableHead>Sucursal</TableHead>
              <TableHead className="text-right">Total</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead>Fecha</TableHead>
              <TableHead className="w-[100px]">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredPedidos.length > 0 ? (
              filteredPedidos.map((pedido) => (
                <TableRow key={pedido.id}>
                  <TableCell className="font-medium">#{pedido.id}</TableCell>
                  <TableCell>{getEscuelaName(pedido.schoolId)}</TableCell>
                  <TableCell>{getDeliveryBadge(pedido.deliveryType)}</TableCell>
                  <TableCell>{getSucursalName(pedido.pickupBranchId)}</TableCell>
                  <TableCell className="text-right font-medium">
                    {formatCurrency(pedido.totalAmount)}
                  </TableCell>
                  <TableCell>{getStatusBadge(pedido.status)}</TableCell>
                  <TableCell className="text-muted-foreground text-sm">
                    {formatDate(pedido.createdAt)}
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleViewDetails(pedido)}>
                          <Eye className="mr-2 h-4 w-4" />
                          Ver detalles
                        </DropdownMenuItem>
                        {pedido.status === 'pendiente' && (
                          <>
                            <DropdownMenuItem onClick={() => handleMarkAsReady(pedido.id)}>
                              <PackageCheck className="mr-2 h-4 w-4" />
                              Marcar como listo
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={() => handleCancel(pedido.id)}
                              className="text-destructive"
                            >
                              <XCircle className="mr-2 h-4 w-4" />
                              Cancelar pedido
                            </DropdownMenuItem>
                          </>
                        )}
                        {pedido.status === 'listo' && (
                          <DropdownMenuItem onClick={() => handleMarkAsDelivered(pedido.id)}>
                            <CheckCircle className="mr-2 h-4 w-4" />
                            Marcar como entregado
                          </DropdownMenuItem>
                        )}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={8} className="h-24 text-center">
                  No se encontraron pedidos
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Detail Sheet */}
      <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
        <SheetContent className="sm:max-w-lg">
          {selectedPedido && (
            <>
              <SheetHeader>
                <SheetTitle>Pedido #{selectedPedido.id}</SheetTitle>
                <SheetDescription>
                  {formatDate(selectedPedido.createdAt)}
                </SheetDescription>
              </SheetHeader>

              <div className="mt-6 space-y-6">
                {/* Order Info */}
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Estado:</span>
                    {getStatusBadge(selectedPedido.status)}
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Escuela:</span>
                    <span className="font-medium">
                      {getEscuelaName(selectedPedido.schoolId)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Tipo de entrega:</span>
                    {getDeliveryBadge(selectedPedido.deliveryType)}
                  </div>
                  {selectedPedido.pickupBranchId && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Sucursal:</span>
                      <span className="font-medium">
                        {getSucursalName(selectedPedido.pickupBranchId)}
                      </span>
                    </div>
                  )}
                </div>

                {/* Order Items */}
                <div>
                  <h4 className="font-semibold mb-3">Productos</h4>
                  <div className="space-y-3">
                    {getPedidoItems(selectedPedido.id).map((item) => {
                      const productInfo = getProductInfo(item.productVariantId);
                      return (
                        <div
                          key={item.id}
                          className="flex items-center justify-between p-3 rounded-lg border"
                        >
                          <div>
                            <p className="font-medium">{productInfo.name}</p>
                            <p className="text-sm text-muted-foreground">
                              SKU: {productInfo.sku} | Talla: {productInfo.talla}
                            </p>
                            <p className="text-sm">
                              {item.quantity} x {formatCurrency(item.unitPrice)}
                            </p>
                          </div>
                          <p className="font-medium">
                            {formatCurrency(item.quantity * item.unitPrice)}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Total */}
                <div className="flex justify-between items-center pt-4 border-t">
                  <span className="text-lg font-semibold">Total:</span>
                  <span className="text-2xl font-bold">
                    {formatCurrency(selectedPedido.totalAmount)}
                  </span>
                </div>

                {/* Actions */}
                <div className="flex gap-2 pt-4">
                  {selectedPedido.status === 'pendiente' && (
                    <>
                      <Button
                        className="flex-1"
                        onClick={() => {
                          handleMarkAsReady(selectedPedido.id);
                          setSheetOpen(false);
                        }}
                      >
                        <PackageCheck className="mr-2 h-4 w-4" />
                        Marcar como listo
                      </Button>
                      <Button
                        variant="destructive"
                        onClick={() => {
                          handleCancel(selectedPedido.id);
                          setSheetOpen(false);
                        }}
                      >
                        <XCircle className="mr-2 h-4 w-4" />
                        Cancelar
                      </Button>
                    </>
                  )}
                  {selectedPedido.status === 'listo' && (
                    <Button
                      className="flex-1"
                      onClick={() => {
                        handleMarkAsDelivered(selectedPedido.id);
                        setSheetOpen(false);
                      }}
                    >
                      <CheckCircle className="mr-2 h-4 w-4" />
                      Marcar como entregado
                    </Button>
                  )}
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}
