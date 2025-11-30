'use client';

import { useState } from 'react';
import { useInitializeStore } from '@/lib/store/useInitializeStore';
import { useAppSelector, useAppDispatch } from '@/lib/store/hooks';
import { selectInventarios, updateInventario } from '@/lib/store/slices/inventariosSlice';
import { selectSucursales } from '@/lib/store/slices/sucursalesSlice';
import { selectVariants, selectProductos } from '@/lib/store/slices/productosSlice';
import { selectTallas } from '@/lib/store/slices/tallasSlice';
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
import { Search, Edit2, Check, X } from 'lucide-react';
import { toast } from 'sonner';

export default function InventariosPage() {
  useInitializeStore();

  const inventarios = useAppSelector(selectInventarios);
  const sucursales = useAppSelector(selectSucursales);
  const variants = useAppSelector(selectVariants);
  const productos = useAppSelector(selectProductos);
  const tallas = useAppSelector(selectTallas);
  const dispatch = useAppDispatch();

  const [search, setSearch] = useState('');
  const [sucursalFilter, setSucursalFilter] = useState('');
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editValues, setEditValues] = useState({ quantityOnHand: 0, quantityReserved: 0 });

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

  const getSucursalName = (branchId: number) => {
    return sucursales.find((s) => s.id === branchId)?.name || 'Desconocida';
  };

  const filteredInventarios = inventarios.filter((inv) => {
    const productInfo = getProductInfo(inv.productVariantId);
    const matchesSearch =
      productInfo.name.toLowerCase().includes(search.toLowerCase()) ||
      productInfo.sku.toLowerCase().includes(search.toLowerCase());
    const matchesSucursal = !sucursalFilter || inv.branchId === parseInt(sucursalFilter);
    return matchesSearch && matchesSucursal;
  });

  const getStockStatus = (onHand: number, reserved: number) => {
    const available = onHand - reserved;
    if (available <= 0) return { label: 'Sin stock', variant: 'destructive' as const };
    if (available < 10) return { label: 'Stock bajo', variant: 'secondary' as const };
    return { label: 'OK', variant: 'default' as const };
  };

  const startEditing = (inv: typeof inventarios[0]) => {
    setEditingId(inv.id);
    setEditValues({ quantityOnHand: inv.quantityOnHand, quantityReserved: inv.quantityReserved });
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditValues({ quantityOnHand: 0, quantityReserved: 0 });
  };

  const saveEditing = (id: number) => {
    dispatch(updateInventario({ id, ...editValues }));
    setEditingId(null);
    toast.success('Inventario actualizado');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Inventarios</h1>
        <p className="text-muted-foreground">
          Gestiona el stock de productos por sucursal
        </p>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Buscar por producto o SKU..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={sucursalFilter} onValueChange={setSucursalFilter}>
          <SelectTrigger className="w-[200px]">
            <SelectValue placeholder="Todas las sucursales" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas las sucursales</SelectItem>
            {sucursales.map((sucursal) => (
              <SelectItem key={sucursal.id} value={sucursal.id.toString()}>
                {sucursal.name}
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
              <TableHead>Sucursal</TableHead>
              <TableHead>Producto</TableHead>
              <TableHead>SKU</TableHead>
              <TableHead>Talla</TableHead>
              <TableHead className="text-right">En Stock</TableHead>
              <TableHead className="text-right">Reservado</TableHead>
              <TableHead className="text-right">Disponible</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead className="w-[100px]">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredInventarios.length > 0 ? (
              filteredInventarios.map((inv) => {
                const productInfo = getProductInfo(inv.productVariantId);
                const available = inv.quantityOnHand - inv.quantityReserved;
                const status = getStockStatus(inv.quantityOnHand, inv.quantityReserved);
                const isEditing = editingId === inv.id;

                return (
                  <TableRow key={inv.id}>
                    <TableCell>{getSucursalName(inv.branchId)}</TableCell>
                    <TableCell className="font-medium">{productInfo.name}</TableCell>
                    <TableCell className="font-mono text-sm">{productInfo.sku}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{productInfo.talla}</Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      {isEditing ? (
                        <Input
                          type="number"
                          min="0"
                          className="w-20 text-right"
                          value={editValues.quantityOnHand}
                          onChange={(e) =>
                            setEditValues({
                              ...editValues,
                              quantityOnHand: parseInt(e.target.value) || 0,
                            })
                          }
                        />
                      ) : (
                        inv.quantityOnHand
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      {isEditing ? (
                        <Input
                          type="number"
                          min="0"
                          className="w-20 text-right"
                          value={editValues.quantityReserved}
                          onChange={(e) =>
                            setEditValues({
                              ...editValues,
                              quantityReserved: parseInt(e.target.value) || 0,
                            })
                          }
                        />
                      ) : (
                        inv.quantityReserved
                      )}
                    </TableCell>
                    <TableCell className="text-right font-medium">
                      {isEditing
                        ? editValues.quantityOnHand - editValues.quantityReserved
                        : available}
                    </TableCell>
                    <TableCell>
                      <Badge variant={status.variant}>{status.label}</Badge>
                    </TableCell>
                    <TableCell>
                      {isEditing ? (
                        <div className="flex gap-1">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => saveEditing(inv.id)}
                          >
                            <Check className="h-4 w-4 text-green-600" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={cancelEditing}
                          >
                            <X className="h-4 w-4 text-destructive" />
                          </Button>
                        </div>
                      ) : (
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => startEditing(inv)}
                        >
                          <Edit2 className="h-4 w-4" />
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })
            ) : (
              <TableRow>
                <TableCell colSpan={9} className="h-24 text-center">
                  No se encontraron registros de inventario
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
