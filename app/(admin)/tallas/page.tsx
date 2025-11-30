'use client';

import { useState } from 'react';
import { useInitializeStore } from '@/lib/store/useInitializeStore';
import { useAppSelector, useAppDispatch } from '@/lib/store/hooks';
import { selectTallas, addTalla, deleteTalla } from '@/lib/store/slices/tallasSlice';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Plus, Search, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

export default function TallasPage() {
  useInitializeStore();

  const tallas = useAppSelector(selectTallas);
  const dispatch = useAppDispatch();

  const [search, setSearch] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [newTalla, setNewTalla] = useState({ code: '', label: '' });

  const filteredTallas = tallas.filter(
    (t) =>
      t.label.toLowerCase().includes(search.toLowerCase()) ||
      t.code.toLowerCase().includes(search.toLowerCase())
  );

  const handleCreate = () => {
    if (!newTalla.code || !newTalla.label) {
      toast.error('Por favor completa todos los campos');
      return;
    }

    dispatch(addTalla(newTalla));
    setNewTalla({ code: '', label: '' });
    setDialogOpen(false);
    toast.success('Talla creada exitosamente');
  };

  const handleDelete = (id: number, label: string) => {
    if (confirm(`¿Estás seguro de eliminar la talla "${label}"?`)) {
      dispatch(deleteTalla(id));
      toast.success('Talla eliminada');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Tallas</h1>
          <p className="text-muted-foreground">
            Gestiona el catálogo de tallas disponibles
          </p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Nueva Talla
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Crear Nueva Talla</DialogTitle>
              <DialogDescription>
                Ingresa los datos de la nueva talla
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="code">Código</Label>
                <Input
                  id="code"
                  placeholder="XL"
                  value={newTalla.code}
                  onChange={(e) =>
                    setNewTalla({ ...newTalla, code: e.target.value })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="label">Etiqueta</Label>
                <Input
                  id="label"
                  placeholder="Extra Grande"
                  value={newTalla.label}
                  onChange={(e) =>
                    setNewTalla({ ...newTalla, label: e.target.value })
                  }
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setDialogOpen(false)}>
                Cancelar
              </Button>
              <Button onClick={handleCreate}>Crear Talla</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Search */}
      <div className="flex items-center gap-2">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Buscar por código o etiqueta..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      {/* Table */}
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[80px]">ID</TableHead>
              <TableHead className="w-[120px]">Código</TableHead>
              <TableHead>Etiqueta</TableHead>
              <TableHead className="w-[100px] text-right">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredTallas.length > 0 ? (
              filteredTallas.map((talla) => (
                <TableRow key={talla.id}>
                  <TableCell className="font-medium">{talla.id}</TableCell>
                  <TableCell className="font-mono">{talla.code}</TableCell>
                  <TableCell>{talla.label}</TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDelete(talla.id, talla.label)}
                    >
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={4} className="h-24 text-center">
                  No se encontraron tallas
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
