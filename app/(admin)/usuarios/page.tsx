'use client';

import { useState } from 'react';
import { useInitializeStore } from '@/lib/store/useInitializeStore';
import { useAppSelector, useAppDispatch } from '@/lib/store/hooks';
import {
  selectUsuarios,
  addUsuario,
  deleteUsuario,
  toggleUsuarioActive,
} from '@/lib/store/slices/usuariosSlice';
import { selectSucursales } from '@/lib/store/slices/sucursalesSlice';
import type { UserRole } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Plus,
  Search,
  MoreHorizontal,
  Trash2,
  UserCheck,
  UserX,
  Shield,
  Store,
} from 'lucide-react';
import { toast } from 'sonner';

export default function UsuariosPage() {
  useInitializeStore();

  const usuarios = useAppSelector(selectUsuarios);
  const sucursales = useAppSelector(selectSucursales);
  const dispatch = useAppDispatch();

  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [newUsuario, setNewUsuario] = useState({
    email: '',
    name: '',
    role: '' as UserRole | '',
    branchId: undefined as number | undefined,
  });

  const getSucursalName = (branchId?: number) => {
    if (!branchId) return '-';
    return sucursales.find((s) => s.id === branchId)?.name || 'Desconocida';
  };

  const filteredUsuarios = usuarios.filter((usuario) => {
    const matchesSearch =
      usuario.name.toLowerCase().includes(search.toLowerCase()) ||
      usuario.email.toLowerCase().includes(search.toLowerCase());
    const matchesRole = !roleFilter || roleFilter === 'all' || usuario.role === roleFilter;
    const matchesStatus =
      !statusFilter ||
      statusFilter === 'all' ||
      (statusFilter === 'active' && usuario.active) ||
      (statusFilter === 'inactive' && !usuario.active);
    return matchesSearch && matchesRole && matchesStatus;
  });

  const handleCreate = () => {
    if (!newUsuario.email || !newUsuario.name || !newUsuario.role) {
      toast.error('Por favor completa todos los campos requeridos');
      return;
    }

    if (newUsuario.role === 'dependiente' && !newUsuario.branchId) {
      toast.error('Los dependientes deben tener una sucursal asignada');
      return;
    }

    dispatch(
      addUsuario({
        email: newUsuario.email,
        name: newUsuario.name,
        role: newUsuario.role as UserRole,
        branchId: newUsuario.branchId,
      })
    );

    setNewUsuario({ email: '', name: '', role: '', branchId: undefined });
    setDialogOpen(false);
    toast.success('Usuario creado exitosamente');
  };

  const handleToggleActive = (id: number, name: string, currentActive: boolean) => {
    dispatch(toggleUsuarioActive(id));
    toast.success(`Usuario "${name}" ${currentActive ? 'desactivado' : 'activado'}`);
  };

  const handleDelete = (id: number, name: string) => {
    if (confirm(`¿Estás seguro de eliminar al usuario "${name}"?`)) {
      dispatch(deleteUsuario(id));
      toast.success('Usuario eliminado');
    }
  };

  const getRoleBadge = (role: UserRole) => {
    if (role === 'admin') {
      return (
        <Badge className="gap-1">
          <Shield className="h-3 w-3" />
          Administrador
        </Badge>
      );
    }
    return (
      <Badge variant="secondary" className="gap-1">
        <Store className="h-3 w-3" />
        Dependiente
      </Badge>
    );
  };

  const getStatusBadge = (active: boolean) => {
    if (active) {
      return (
        <Badge variant="outline" className="gap-1 text-green-600 border-green-600">
          <UserCheck className="h-3 w-3" />
          Activo
        </Badge>
      );
    }
    return (
      <Badge variant="outline" className="gap-1 text-muted-foreground">
        <UserX className="h-3 w-3" />
        Inactivo
      </Badge>
    );
  };

  // Stats
  const totalAdmins = usuarios.filter((u) => u.role === 'admin').length;
  const totalDependientes = usuarios.filter((u) => u.role === 'dependiente').length;
  const totalActivos = usuarios.filter((u) => u.active).length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Usuarios</h1>
          <p className="text-muted-foreground">Gestiona los usuarios del sistema</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Nuevo Usuario
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Crear Nuevo Usuario</DialogTitle>
              <DialogDescription>
                Ingresa los datos del nuevo usuario
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nombre</Label>
                <Input
                  id="name"
                  placeholder="Juan Pérez"
                  value={newUsuario.name}
                  onChange={(e) =>
                    setNewUsuario({ ...newUsuario, name: e.target.value })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Correo Electrónico</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="usuario@uniformes.com"
                  value={newUsuario.email}
                  onChange={(e) =>
                    setNewUsuario({ ...newUsuario, email: e.target.value })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="role">Rol</Label>
                <Select
                  value={newUsuario.role}
                  onValueChange={(value) =>
                    setNewUsuario({
                      ...newUsuario,
                      role: value as UserRole,
                      branchId: value === 'admin' ? undefined : newUsuario.branchId,
                    })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecciona un rol" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="admin">Administrador</SelectItem>
                    <SelectItem value="dependiente">Dependiente</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              {newUsuario.role === 'dependiente' && (
                <div className="space-y-2">
                  <Label htmlFor="branch">Sucursal</Label>
                  <Select
                    value={newUsuario.branchId?.toString() || ''}
                    onValueChange={(value) =>
                      setNewUsuario({ ...newUsuario, branchId: parseInt(value) })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Selecciona una sucursal" />
                    </SelectTrigger>
                    <SelectContent>
                      {sucursales.map((sucursal) => (
                        <SelectItem key={sucursal.id} value={sucursal.id.toString()}>
                          {sucursal.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setDialogOpen(false)}>
                Cancelar
              </Button>
              <Button onClick={handleCreate}>Crear Usuario</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <div className="rounded-lg border p-4">
          <p className="text-sm text-muted-foreground">Total Usuarios</p>
          <p className="text-2xl font-bold">{usuarios.length}</p>
        </div>
        <div className="rounded-lg border p-4">
          <p className="text-sm text-muted-foreground">Administradores</p>
          <p className="text-2xl font-bold">{totalAdmins}</p>
        </div>
        <div className="rounded-lg border p-4">
          <p className="text-sm text-muted-foreground">Dependientes</p>
          <p className="text-2xl font-bold">{totalDependientes}</p>
        </div>
        <div className="rounded-lg border p-4">
          <p className="text-sm text-muted-foreground">Activos</p>
          <p className="text-2xl font-bold text-green-600">{totalActivos}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Buscar por nombre o email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={roleFilter} onValueChange={setRoleFilter}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Rol" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos los roles</SelectItem>
            <SelectItem value="admin">Administrador</SelectItem>
            <SelectItem value="dependiente">Dependiente</SelectItem>
          </SelectContent>
        </Select>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[150px]">
            <SelectValue placeholder="Estado" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos</SelectItem>
            <SelectItem value="active">Activos</SelectItem>
            <SelectItem value="inactive">Inactivos</SelectItem>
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
              <TableHead>Email</TableHead>
              <TableHead>Rol</TableHead>
              <TableHead>Sucursal</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead className="w-[100px]">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredUsuarios.length > 0 ? (
              filteredUsuarios.map((usuario) => (
                <TableRow key={usuario.id}>
                  <TableCell className="font-medium">{usuario.id}</TableCell>
                  <TableCell className="font-medium">{usuario.name}</TableCell>
                  <TableCell className="text-muted-foreground">{usuario.email}</TableCell>
                  <TableCell>{getRoleBadge(usuario.role)}</TableCell>
                  <TableCell>{getSucursalName(usuario.branchId)}</TableCell>
                  <TableCell>{getStatusBadge(usuario.active)}</TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem
                          onClick={() =>
                            handleToggleActive(usuario.id, usuario.name, usuario.active)
                          }
                        >
                          {usuario.active ? (
                            <>
                              <UserX className="mr-2 h-4 w-4" />
                              Desactivar
                            </>
                          ) : (
                            <>
                              <UserCheck className="mr-2 h-4 w-4" />
                              Activar
                            </>
                          )}
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => handleDelete(usuario.id, usuario.name)}
                          className="text-destructive"
                        >
                          <Trash2 className="mr-2 h-4 w-4" />
                          Eliminar
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={7} className="h-24 text-center">
                  No se encontraron usuarios
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
