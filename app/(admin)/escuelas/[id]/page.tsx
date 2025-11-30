'use client';

import { use } from 'react';
import { useInitializeStore } from '@/lib/store/useInitializeStore';
import { useAppSelector } from '@/lib/store/hooks';
import { selectEscuelas } from '@/lib/store/slices/escuelasSlice';
import { selectProductos } from '@/lib/store/slices/productosSlice';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { ArrowLeft, Shirt, Eye } from 'lucide-react';
import Link from 'next/link';

export default function EscuelaDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  useInitializeStore();

  const escuelas = useAppSelector(selectEscuelas);
  const productos = useAppSelector(selectProductos);

  const escuela = escuelas.find((e) => e.id === parseInt(id));
  const productosEscuela = productos.filter((p) => p.schoolId === parseInt(id));

  if (!escuela) {
    return (
      <div className="flex flex-col items-center justify-center h-[50vh] space-y-4">
        <p className="text-lg text-muted-foreground">Escuela no encontrada</p>
        <Button asChild>
          <Link href="/escuelas">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Volver a Escuelas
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
          <Link href="/escuelas">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{escuela.name}</h1>
          <p className="text-muted-foreground">Código: {escuela.code}</p>
        </div>
      </div>

      {/* Info Cards */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Información General</CardTitle>
            <CardDescription>Datos de la escuela</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex justify-between">
              <span className="text-muted-foreground">ID:</span>
              <span className="font-medium">{escuela.id}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Código:</span>
              <span className="font-medium">{escuela.code}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Nombre:</span>
              <span className="font-medium">{escuela.name}</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shirt className="h-5 w-5" />
              Productos
            </CardTitle>
            <CardDescription>
              {productosEscuela.length} productos registrados
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild className="w-full">
              <Link href={`/productos?escuela=${escuela.id}`}>
                Ver Productos de esta Escuela
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Products Table */}
      <Card>
        <CardHeader>
          <CardTitle>Productos de {escuela.name}</CardTitle>
          <CardDescription>
            Lista de uniformes disponibles para esta escuela
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Nombre</TableHead>
                <TableHead>Descripción</TableHead>
                <TableHead className="w-[100px]">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {productosEscuela.length > 0 ? (
                productosEscuela.map((producto) => (
                  <TableRow key={producto.id}>
                    <TableCell className="font-medium">{producto.id}</TableCell>
                    <TableCell>{producto.name}</TableCell>
                    <TableCell className="text-muted-foreground">
                      {producto.description}
                    </TableCell>
                    <TableCell>
                      <Button variant="ghost" size="icon" asChild>
                        <Link href={`/productos/${producto.id}`}>
                          <Eye className="h-4 w-4" />
                        </Link>
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={4} className="h-24 text-center">
                    No hay productos registrados para esta escuela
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
