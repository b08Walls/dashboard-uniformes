'use client';

import { use } from 'react';
import { useInitializeStore } from '@/lib/store/useInitializeStore';
import { useAppSelector } from '@/lib/store/hooks';
import { selectSucursales } from '@/lib/store/slices/sucursalesSlice';
import { selectInventarios } from '@/lib/store/slices/inventariosSlice';
import { selectVariants, selectProductos } from '@/lib/store/slices/productosSlice';
import { selectTallas } from '@/lib/store/slices/tallasSlice';
import { Button } from '@/components/ui/button';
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
import { ArrowLeft, Package } from 'lucide-react';
import Link from 'next/link';

export default function SucursalDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  useInitializeStore();

  const sucursales = useAppSelector(selectSucursales);
  const inventarios = useAppSelector(selectInventarios);
  const variants = useAppSelector(selectVariants);
  const productos = useAppSelector(selectProductos);
  const tallas = useAppSelector(selectTallas);

  const sucursal = sucursales.find((s) => s.id === parseInt(id));
  const inventarioSucursal = inventarios.filter((i) => i.branchId === parseInt(id));

  const getProductInfo = (variantId: number) => {
    const variant = variants.find((v) => v.id === variantId);
    if (!variant) return { name: 'Desconocido', sku: '?', talla: '?' };

    const producto = productos.find((p) => p.id === variant.productId);
    const talla = tallas.find((t) => t.id === variant.sizeId);

    return {
      name: producto?.name || 'Desconocido',
      sku: variant.variantSku,
      talla: talla?.code || '?',
    };
  };

  const getStockStatus = (onHand: number, reserved: number) => {
    const available = onHand - reserved;
    if (available <= 0) return { label: 'Sin stock', variant: 'destructive' as const };
    if (available < 10) return { label: 'Stock bajo', variant: 'secondary' as const };
    return { label: 'Disponible', variant: 'default' as const };
  };

  if (!sucursal) {
    return (
      <div className="flex flex-col items-center justify-center h-[50vh] space-y-4">
        <p className="text-lg text-muted-foreground">Sucursal no encontrada</p>
        <Button asChild>
          <Link href="/sucursales">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Volver a Sucursales
          </Link>
        </Button>
      </div>
    );
  }

  const totalStock = inventarioSucursal.reduce((acc, i) => acc + i.quantityOnHand, 0);
  const totalReserved = inventarioSucursal.reduce((acc, i) => acc + i.quantityReserved, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/sucursales">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{sucursal.name}</h1>
          <p className="text-muted-foreground">Código: {sucursal.code}</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">ID Sucursal</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{sucursal.id}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Productos en Stock</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{inventarioSucursal.length}</p>
            <p className="text-xs text-muted-foreground">variantes registradas</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Stock Total</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{totalStock}</p>
            <p className="text-xs text-muted-foreground">unidades</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Reservado</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{totalReserved}</p>
            <p className="text-xs text-muted-foreground">unidades</p>
          </CardContent>
        </Card>
      </div>

      {/* Inventory Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Package className="h-5 w-5" />
            Inventario de {sucursal.name}
          </CardTitle>
          <CardDescription>
            Stock de productos disponibles en esta sucursal
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Producto</TableHead>
                <TableHead>SKU</TableHead>
                <TableHead>Talla</TableHead>
                <TableHead className="text-right">En Stock</TableHead>
                <TableHead className="text-right">Reservado</TableHead>
                <TableHead className="text-right">Disponible</TableHead>
                <TableHead>Estado</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {inventarioSucursal.length > 0 ? (
                inventarioSucursal.map((inv) => {
                  const productInfo = getProductInfo(inv.productVariantId);
                  const available = inv.quantityOnHand - inv.quantityReserved;
                  const status = getStockStatus(inv.quantityOnHand, inv.quantityReserved);

                  return (
                    <TableRow key={inv.id}>
                      <TableCell className="font-medium">{productInfo.name}</TableCell>
                      <TableCell className="font-mono text-sm">{productInfo.sku}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{productInfo.talla}</Badge>
                      </TableCell>
                      <TableCell className="text-right">{inv.quantityOnHand}</TableCell>
                      <TableCell className="text-right">{inv.quantityReserved}</TableCell>
                      <TableCell className="text-right font-medium">{available}</TableCell>
                      <TableCell>
                        <Badge variant={status.variant}>{status.label}</Badge>
                      </TableCell>
                    </TableRow>
                  );
                })
              ) : (
                <TableRow>
                  <TableCell colSpan={7} className="h-24 text-center">
                    No hay inventario registrado en esta sucursal
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
