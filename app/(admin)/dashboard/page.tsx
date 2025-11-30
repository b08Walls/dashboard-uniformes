'use client';

import { useInitializeStore } from '@/lib/store/useInitializeStore';
import { useAppSelector } from '@/lib/store/hooks';
import { selectEscuelas } from '@/lib/store/slices/escuelasSlice';
import { selectProductos } from '@/lib/store/slices/productosSlice';
import { selectSucursales } from '@/lib/store/slices/sucursalesSlice';
import { selectPedidos, selectPendingPedidos } from '@/lib/store/slices/pedidosSlice';
import { selectLowStockInventarios } from '@/lib/store/slices/inventariosSlice';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  GraduationCap,
  Shirt,
  Store,
  ShoppingCart,
  AlertTriangle,
  TrendingUp,
} from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  useInitializeStore();

  const escuelas = useAppSelector(selectEscuelas);
  const productos = useAppSelector(selectProductos);
  const sucursales = useAppSelector(selectSucursales);
  const pedidos = useAppSelector(selectPedidos);
  const pedidosPendientes = useAppSelector(selectPendingPedidos);
  const lowStock = useAppSelector(selectLowStockInventarios);

  const recentPedidos = [...pedidos]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  const getStatusBadge = (status: string) => {
    const variants: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
      pendiente: 'default',
      listo: 'secondary',
      entregado: 'outline',
      cancelado: 'destructive',
    };
    const labels: Record<string, string> = {
      pendiente: 'Pendiente',
      listo: 'Listo',
      entregado: 'Entregado',
      cancelado: 'Cancelado',
    };
    return <Badge variant={variants[status] || 'default'}>{labels[status] || status}</Badge>;
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-MX', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Resumen general del sistema de uniformes
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Escuelas</CardTitle>
            <GraduationCap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{escuelas.length}</div>
            <p className="text-xs text-muted-foreground">
              Escuelas registradas
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Productos</CardTitle>
            <Shirt className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{productos.length}</div>
            <p className="text-xs text-muted-foreground">
              Productos en catálogo
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Sucursales</CardTitle>
            <Store className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{sucursales.length}</div>
            <p className="text-xs text-muted-foreground">
              Sucursales activas
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pedidos Pendientes</CardTitle>
            <ShoppingCart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{pedidosPendientes.length}</div>
            <p className="text-xs text-muted-foreground">
              Requieren atención
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Alerts and Recent Orders */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        {/* Low Stock Alert */}
        <Card className="col-span-3">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-amber-500" />
              Alertas de Inventario
            </CardTitle>
            <CardDescription>
              Productos con stock bajo (menos de 10 unidades)
            </CardDescription>
          </CardHeader>
          <CardContent>
            {lowStock.length > 0 ? (
              <div className="space-y-2">
                {lowStock.slice(0, 5).map((inv) => (
                  <div
                    key={inv.id}
                    className="flex items-center justify-between rounded-lg border p-3"
                  >
                    <div>
                      <p className="text-sm font-medium">Variante #{inv.productVariantId}</p>
                      <p className="text-xs text-muted-foreground">
                        Sucursal #{inv.branchId}
                      </p>
                    </div>
                    <Badge variant="destructive">
                      {inv.quantityOnHand - inv.quantityReserved} disponibles
                    </Badge>
                  </div>
                ))}
                {lowStock.length > 5 && (
                  <Link
                    href="/inventarios"
                    className="text-sm text-primary hover:underline"
                  >
                    Ver todos ({lowStock.length})
                  </Link>
                )}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">
                No hay alertas de stock bajo
              </p>
            )}
          </CardContent>
        </Card>

        {/* Recent Orders */}
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Pedidos Recientes
            </CardTitle>
            <CardDescription>
              Últimos pedidos registrados en el sistema
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Fecha</TableHead>
                  <TableHead>Total</TableHead>
                  <TableHead>Estado</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentPedidos.map((pedido) => (
                  <TableRow key={pedido.id}>
                    <TableCell className="font-medium">#{pedido.id}</TableCell>
                    <TableCell>{formatDate(pedido.createdAt)}</TableCell>
                    <TableCell>{formatCurrency(pedido.totalAmount)}</TableCell>
                    <TableCell>{getStatusBadge(pedido.status)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <div className="mt-4">
              <Link
                href="/pedidos"
                className="text-sm text-primary hover:underline"
              >
                Ver todos los pedidos
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
