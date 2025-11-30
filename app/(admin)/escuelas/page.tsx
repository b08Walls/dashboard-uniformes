'use client';

import { useState } from 'react';
import { useInitializeStore } from '@/lib/store/useInitializeStore';
import { useAppSelector, useAppDispatch } from '@/lib/store/hooks';
import { selectEscuelas, addEscuela, deleteEscuela } from '@/lib/store/slices/escuelasSlice';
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
import { Plus, Search, Eye, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { toast } from 'sonner';

export default function EscuelasPage() {
  useInitializeStore();

  const escuelas = useAppSelector(selectEscuelas);
  const dispatch = useAppDispatch();

  const [search, setSearch] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [newEscuela, setNewEscuela] = useState({ code: '', name: '' });

  const filteredEscuelas = escuelas.filter(
    (e) =>
      e.name.toLowerCase().includes(search.toLowerCase()) ||
      e.code.toLowerCase().includes(search.toLowerCase())
  );

  const handleCreate = () => {
    if (!newEscuela.code || !newEscuela.name) {
      toast.error('Por favor completa todos los campos');
      return;
    }

    dispatch(addEscuela(newEscuela));
    setNewEscuela({ code: '', name: '' });
    setDialogOpen(false);
    toast.success('Escuela creada exitosamente');
  };

  const handleDelete = (id: number, name: string) => {
    if (confirm(`¿Estás seguro de eliminar la escuela "${name}"?`)) {
      dispatch(deleteEscuela(id));
      toast.success('Escuela eliminada');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Escuelas</h1>
          <p className="text-muted-foreground">
            Gestiona el catálogo de escuelas registradas
          </p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Nueva Escuela
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Registrar Nueva Escuela</DialogTitle>
              <DialogDescription>
                Ingresa los datos de la nueva escuela
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="code">Código</Label>
                <Input
                  id="code"
                  placeholder="ESC001"
                  value={newEscuela.code}
                  onChange={(e) =>
                    setNewEscuela({ ...newEscuela, code: e.target.value })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="name">Nombre</Label>
                <Input
                  id="name"
                  placeholder="Nombre de la escuela"
                  value={newEscuela.name}
                  onChange={(e) =>
                    setNewEscuela({ ...newEscuela, name: e.target.value })
                  }
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setDialogOpen(false)}>
                Cancelar
              </Button>
              <Button onClick={handleCreate}>Crear Escuela</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Search */}
      <div className="flex items-center gap-2">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Buscar por nombre o código..."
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
              <TableHead className="w-[100px]">Código</TableHead>
              <TableHead>Nombre</TableHead>
              <TableHead className="w-[150px] text-right">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredEscuelas.length > 0 ? (
              filteredEscuelas.map((escuela) => (
                <TableRow key={escuela.id}>
                  <TableCell className="font-medium">{escuela.code}</TableCell>
                  <TableCell>{escuela.name}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="icon" asChild>
                        <Link href={`/escuelas/${escuela.id}`}>
                          <Eye className="h-4 w-4" />
                        </Link>
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDelete(escuela.id, escuela.name)}
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={3} className="h-24 text-center">
                  No se encontraron escuelas
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
