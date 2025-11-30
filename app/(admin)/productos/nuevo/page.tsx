'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useInitializeStore } from '@/lib/store/useInitializeStore';
import { useAppSelector, useAppDispatch } from '@/lib/store/hooks';
import { addProducto } from '@/lib/store/slices/productosSlice';
import { selectEscuelas } from '@/lib/store/slices/escuelasSlice';
import { selectTallas } from '@/lib/store/slices/tallasSlice';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, Plus, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { toast } from 'sonner';

interface VariantInput {
  sizeId: number;
  price: number;
}

export default function NuevoProductoPage() {
  useInitializeStore();

  const escuelas = useAppSelector(selectEscuelas);
  const tallas = useAppSelector(selectTallas);
  const dispatch = useAppDispatch();
  const router = useRouter();

  const [schoolId, setSchoolId] = useState('');
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [variants, setVariants] = useState<VariantInput[]>([]);

  const addVariant = () => {
    if (tallas.length === 0) {
      toast.error('No hay tallas disponibles');
      return;
    }
    setVariants([...variants, { sizeId: tallas[0].id, price: 0 }]);
  };

  const removeVariant = (index: number) => {
    setVariants(variants.filter((_, i) => i !== index));
  };

  const updateVariant = (index: number, field: 'sizeId' | 'price', value: number) => {
    const updated = [...variants];
    updated[index] = { ...updated[index], [field]: value };
    setVariants(updated);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!schoolId || !name) {
      toast.error('Por favor completa los campos requeridos');
      return;
    }

    if (variants.length === 0) {
      toast.error('Agrega al menos una variante (talla)');
      return;
    }

    dispatch(
      addProducto({
        schoolId: parseInt(schoolId),
        name,
        description,
        variants,
      })
    );

    toast.success('Producto creado exitosamente');
    router.push('/productos');
  };

  const getTallaLabel = (sizeId: number) => {
    const talla = tallas.find((t) => t.id === sizeId);
    return talla ? `${talla.code} - ${talla.label}` : '';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/productos">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Nuevo Producto</h1>
          <p className="text-muted-foreground">
            Crea un nuevo producto con sus variantes de talla
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Info */}
        <Card>
          <CardHeader>
            <CardTitle>Información Básica</CardTitle>
            <CardDescription>Datos generales del producto</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="escuela">Escuela *</Label>
              <Select value={schoolId} onValueChange={setSchoolId}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecciona una escuela" />
                </SelectTrigger>
                <SelectContent>
                  {escuelas.map((escuela) => (
                    <SelectItem key={escuela.id} value={escuela.id.toString()}>
                      {escuela.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="name">Nombre del Producto *</Label>
              <Input
                id="name"
                placeholder="Ej: Playera Polo Blanca"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Descripción</Label>
              <Textarea
                id="description"
                placeholder="Descripción del producto..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
              />
            </div>
          </CardContent>
        </Card>

        {/* Variants */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Variantes (Tallas y Precios)</CardTitle>
                <CardDescription>
                  Define las tallas disponibles y sus precios
                </CardDescription>
              </div>
              <Button type="button" variant="outline" onClick={addVariant}>
                <Plus className="mr-2 h-4 w-4" />
                Agregar Talla
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {variants.length > 0 ? (
              <div className="space-y-4">
                {variants.map((variant, index) => (
                  <div
                    key={index}
                    className="flex items-end gap-4 rounded-lg border p-4"
                  >
                    <div className="flex-1 space-y-2">
                      <Label>Talla</Label>
                      <Select
                        value={variant.sizeId.toString()}
                        onValueChange={(v) =>
                          updateVariant(index, 'sizeId', parseInt(v))
                        }
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {tallas.map((talla) => (
                            <SelectItem key={talla.id} value={talla.id.toString()}>
                              {talla.code} - {talla.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="flex-1 space-y-2">
                      <Label>Precio (MXN)</Label>
                      <Input
                        type="number"
                        min="0"
                        step="0.01"
                        placeholder="0.00"
                        value={variant.price || ''}
                        onChange={(e) =>
                          updateVariant(index, 'price', parseFloat(e.target.value) || 0)
                        }
                      />
                    </div>

                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => removeVariant(index)}
                    >
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-center text-sm text-muted-foreground py-8">
                No hay variantes. Haz clic en &quot;Agregar Talla&quot; para comenzar.
              </p>
            )}
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex justify-end gap-4">
          <Button type="button" variant="outline" asChild>
            <Link href="/productos">Cancelar</Link>
          </Button>
          <Button type="submit">Crear Producto</Button>
        </div>
      </form>
    </div>
  );
}
