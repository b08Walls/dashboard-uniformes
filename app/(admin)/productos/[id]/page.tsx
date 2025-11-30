'use client';

import { use } from 'react';
import { useInitializeStore } from '@/lib/store/useInitializeStore';
import { useAppSelector } from '@/lib/store/hooks';
import { selectProductos, selectVariants } from '@/lib/store/slices/productosSlice';
import { selectEscuelas } from '@/lib/store/slices/escuelasSlice';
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
import { ArrowLeft, GraduationCap } from 'lucide-react';
import Link from 'next/link';

export default function ProductoDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  useInitializeStore();

  const productos = useAppSelector(selectProductos);
  const variants = useAppSelector(selectVariants);
  const escuelas = useAppSelector(selectEscuelas);
  const tallas = useAppSelector(selectTallas);

  const producto = productos.find((p) => p.id === parseInt(id));
  const productVariants = variants.filter((v) => v.productId === parseInt(id));
  const escuela = escuelas.find((e) => e.id === producto?.schoolId);

  const getTallaInfo = (sizeId: number) => {
    const talla = tallas.find((t) => t.id === sizeId);
    return talla ? { code: talla.code, label: talla.label } : { code: '?', label: 'Desconocida' };
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
    }).format(amount);
  };

  if (!producto) {
    return (
      <div className="flex flex-col items-center justify-center h-[50vh] space-y-4">
        <p className="text-lg text-muted-foreground">Producto no encontrado</p>
        <Button asChild>
          <Link href="/productos">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Volver a Productos
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/productos">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div className="flex-1">
          <h1 className="text-3xl font-bold tracking-tight">{producto.name}</h1>
          <p className="text-muted-foreground">{producto.description}</p>
        </div>
        {escuela && (
          <Badge variant="outline" className="text-base py-1 px-3">
            <GraduationCap className="mr-2 h-4 w-4" />
            {escuela.name}
          </Badge>
        )}
      </div>

      {/* Info Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">ID Producto</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{producto.id}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Variantes</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{productVariants.length}</p>
            <p className="text-xs text-muted-foreground">tallas disponibles</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Rango de Precios</CardTitle>
          </CardHeader>
          <CardContent>
            {productVariants.length > 0 ? (
              <>
                <p className="text-2xl font-bold">
                  {formatCurrency(Math.min(...productVariants.map((v) => v.price)))}
                </p>
                <p className="text-xs text-muted-foreground">
                  hasta {formatCurrency(Math.max(...productVariants.map((v) => v.price)))}
                </p>
              </>
            ) : (
              <p className="text-muted-foreground">Sin precios</p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Variants Table */}
      <Card>
        <CardHeader>
          <CardTitle>Variantes del Producto</CardTitle>
          <CardDescription>
            Tallas y precios disponibles para este producto
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>SKU</TableHead>
                <TableHead>Talla</TableHead>
                <TableHead>Descripción Talla</TableHead>
                <TableHead className="text-right">Precio</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {productVariants.length > 0 ? (
                productVariants.map((variant) => {
                  const tallaInfo = getTallaInfo(variant.sizeId);
                  return (
                    <TableRow key={variant.id}>
                      <TableCell className="font-mono text-sm">
                        {variant.variantSku}
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary">{tallaInfo.code}</Badge>
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {tallaInfo.label}
                      </TableCell>
                      <TableCell className="text-right font-medium">
                        {formatCurrency(variant.price)}
                      </TableCell>
                    </TableRow>
                  );
                })
              ) : (
                <TableRow>
                  <TableCell colSpan={4} className="h-24 text-center">
                    No hay variantes registradas para este producto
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
