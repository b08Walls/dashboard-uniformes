'use client';

import { Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useInitializeStore } from '@/lib/store/useInitializeStore';
import { useAppSelector, useAppDispatch } from '@/lib/store/hooks';
import { selectProductos, selectVariants, deleteProducto } from '@/lib/store/slices/productosSlice';
import { selectEscuelas } from '@/lib/store/slices/escuelasSlice';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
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
import { Badge } from '@/components/ui/badge';
import { Plus, Search, Eye, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { toast } from 'sonner';

function ProductosContent() {
  useInitializeStore();

  const searchParams = useSearchParams();
  const initialEscuela = searchParams.get('escuela') || '';

  const productos = useAppSelector(selectProductos);
  const variants = useAppSelector(selectVariants);
  const escuelas = useAppSelector(selectEscuelas);
  const dispatch = useAppDispatch();

  const [search, setSearch] = useState('');
  const [escuelaFilter, setEscuelaFilter] = useState(initialEscuela);

  const filteredProductos = productos.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase());
    const matchesEscuela = !escuelaFilter || escuelaFilter === 'all' || p.schoolId === parseInt(escuelaFilter);
    return matchesSearch && matchesEscuela;
  });

  const getEscuelaName = (schoolId: number) => {
    return escuelas.find((e) => e.id === schoolId)?.name || 'Desconocida';
  };

  const getVariantCount = (productId: number) => {
    return variants.filter((v) => v.productId === productId).length;
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
    }).format(amount);
  };

  const getPriceRange = (productId: number) => {
    const productVariants = variants.filter((v) => v.productId === productId);
    if (productVariants.length === 0) return 'Sin precio';

    const prices = productVariants.map((v) => v.price);
    const min = Math.min(...prices);
    const max = Math.max(...prices);

    if (min === max) return formatCurrency(min);
    return `${formatCurrency(min)} - ${formatCurrency(max)}`;
  };

  const handleDelete = (id: number, name: string) => {
    if (confirm(`¿Estás seguro de eliminar el producto "${name}"?`)) {
      dispatch(deleteProducto(id));
      toast.success('Producto eliminado');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Productos</h1>
          <p className="text-muted-foreground">
            Gestiona el catálogo de productos y uniformes
          </p>
        </div>
        <Button asChild>
          <Link href="/productos/nuevo">
            <Plus className="mr-2 h-4 w-4" />
            Nuevo Producto
          </Link>
        </Button>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Buscar productos..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={escuelaFilter} onValueChange={setEscuelaFilter}>
          <SelectTrigger className="w-[200px]">
            <SelectValue placeholder="Todas las escuelas" />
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
              <TableHead>Nombre</TableHead>
              <TableHead>Escuela</TableHead>
              <TableHead>Variantes</TableHead>
              <TableHead>Precio</TableHead>
              <TableHead className="w-[120px] text-right">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredProductos.length > 0 ? (
              filteredProductos.map((producto) => (
                <TableRow key={producto.id}>
                  <TableCell className="font-medium">{producto.id}</TableCell>
                  <TableCell>
                    <div>
                      <p className="font-medium">{producto.name}</p>
                      <p className="text-sm text-muted-foreground truncate max-w-[300px]">
                        {producto.description}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{getEscuelaName(producto.schoolId)}</Badge>
                  </TableCell>
                  <TableCell>{getVariantCount(producto.id)} tallas</TableCell>
                  <TableCell>{getPriceRange(producto.id)}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="icon" asChild>
                        <Link href={`/productos/${producto.id}`}>
                          <Eye className="h-4 w-4" />
                        </Link>
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDelete(producto.id, producto.name)}
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={6} className="h-24 text-center">
                  No se encontraron productos
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

export default function ProductosPage() {
  return (
    <Suspense fallback={<div className="p-6">Cargando productos...</div>}>
      <ProductosContent />
    </Suspense>
  );
}
