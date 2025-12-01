import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  GraduationCap,
  Package,
  Store,
  ClipboardList,
  Users,
  BarChart3,
  ArrowRight,
  CheckCircle,
} from 'lucide-react';

export default function Home() {
  const features = [
    {
      icon: GraduationCap,
      title: 'Gestión de Escuelas',
      description: 'Administra el catálogo de escuelas y sus uniformes asociados',
    },
    {
      icon: Package,
      title: 'Catálogo de Productos',
      description: 'Productos con variantes de tallas y precios personalizados',
    },
    {
      icon: Store,
      title: 'Multi-Sucursal',
      description: 'Control de inventario distribuido por sucursal',
    },
    {
      icon: ClipboardList,
      title: 'Gestión de Pedidos',
      description: 'Seguimiento completo del ciclo de vida de pedidos',
    },
    {
      icon: Users,
      title: 'Control de Usuarios',
      description: 'Roles de administrador y dependiente con permisos',
    },
    {
      icon: BarChart3,
      title: 'Dashboard Analítico',
      description: 'Métricas y alertas de stock en tiempo real',
    },
  ];

  const highlights = [
    'Interfaz intuitiva en español',
    'Filtros avanzados por escuela y sucursal',
    'Edición inline de inventarios',
    'Flujo de estados de pedidos',
    'Datos de demostración incluidos',
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="flex flex-col items-center text-center space-y-8">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
            <Package className="h-4 w-4" />
            Sistema de Gestión de Uniformes
          </div>

          <h1 className="text-4xl md:text-6xl font-bold tracking-tight max-w-4xl">
            Administra uniformes escolares de manera{' '}
            <span className="text-primary">simple y eficiente</span>
          </h1>

          <p className="text-xl text-muted-foreground max-w-2xl">
            Plataforma integral para la gestión de inventario, pedidos y
            distribución de uniformes escolares. Control total desde un solo
            lugar.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mt-4">
            <Button asChild size="lg" className="text-lg px-8">
              <Link href="/login">
                Comenzar
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-lg px-8">
              <Link href="/dashboard">Ver Demo</Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="container mx-auto px-4 py-16">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">
          Todo lo que necesitas para gestionar uniformes
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <Card key={feature.title} className="border-2 hover:border-primary/50 transition-colors">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <div className="rounded-lg bg-primary/10 p-3">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">{feature.title}</h3>
                    <p className="text-muted-foreground mt-1">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Highlights Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="bg-card rounded-2xl border-2 p-8 md:p-12">
          <div className="flex flex-col md:flex-row gap-8 items-center">
            <div className="flex-1 space-y-4">
              <h2 className="text-2xl md:text-3xl font-bold">
                Demo con datos de ejemplo
              </h2>
              <p className="text-muted-foreground text-lg">
                Explora todas las funcionalidades con datos precargados. Incluye
                escuelas, productos, inventarios y pedidos listos para probar.
              </p>
              <ul className="space-y-3">
                {highlights.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex-shrink-0">
              <Button asChild size="lg" className="text-lg px-8">
                <Link href="/login">
                  Iniciar Sesión
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="container mx-auto px-4 py-8 border-t">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>Sistema de Uniformes - Panel Administrativo</p>
          <p>Demo con datos de ejemplo. No requiere backend.</p>
        </div>
      </footer>
    </div>
  );
}
