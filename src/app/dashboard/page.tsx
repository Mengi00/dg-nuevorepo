"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  MilkIcon as Cow,
  DollarSign,
  TrendingUp,
  Milk,
  MapPin,
} from "lucide-react";
import Link from "next/link";
import {
  SidebarProvider,
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { Separator } from "@/components/ui/separator";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
} from "@/components/ui/breadcrumb";

import { GetFinca } from "@/lib/supabase"; // Importa la función de Supabase

interface Farm {
  id: number;
  Nombre: string;
  Ubicacion: string;
  nvacas: number;
  "Producción de Leche": number;
  Ganacia: number;
  Gastos: number;
  Estado: "excellent" | "good" | "warning" | "critical";
  created_at?: string;
}

export default function DashboardPage() {
  const router = useRouter();
  const [farms, setFarms] = useState<Farm[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const isAuthenticated = localStorage.getItem("isAuthenticated");
    if (!isAuthenticated) {
      router.push("/login");
      return;
    }

    // Cargar datos de Supabase
    async function loadFarms() {
      try {
        setLoading(true);
        setError(null);
        const data = await GetFinca();
        setFarms(data);
      } catch (err) {
        console.error("Error cargando fincas:", err);
        setError("Error al cargar los datos. Por favor, intenta de nuevo.");
      } finally {
        setLoading(false);
      }
    }

    loadFarms();
  }, [router]);

  // Mostrar loading
  if (loading) {
    return (
      <SidebarProvider>
        <AppSidebar />
        <SidebarInset>
          <div
            className="min-h-screen flex items-center justify-center"
            style={{ backgroundColor: "#f5f1eb" }}
          >
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600 mx-auto mb-4"></div>
              <p className="text-amber-800">Cargando datos...</p>
            </div>
          </div>
        </SidebarInset>
      </SidebarProvider>
    );
  }

  // Mostrar error
  if (error) {
    return (
      <SidebarProvider>
        <AppSidebar />
        <SidebarInset>
          <div
            className="min-h-screen flex items-center justify-center"
            style={{ backgroundColor: "#f5f1eb" }}
          >
            <div className="text-center bg-white/95 p-6 rounded-lg shadow-lg">
              <p className="text-red-600 mb-4">{error}</p>
              <Button
                onClick={() => window.location.reload()}
                className="bg-amber-600 hover:bg-amber-700"
              >
                Reintentar
              </Button>
            </div>
          </div>
        </SidebarInset>
      </SidebarProvider>
    );
  }

  // Cálculos con los nuevos nombres de campos
  const totalCows = farms.reduce((sum, farm) => sum + farm.nvacas, 0);
  const totalMilkProduction = farms.reduce(
    (sum, farm) => sum + farm["Producción de Leche"],
    0
  );
  const totalRevenue = farms.reduce((sum, farm) => sum + farm.Ganacia, 0);
  const totalExpenses = farms.reduce((sum, farm) => sum + farm.Gastos, 0);
  const netProfit = totalRevenue - totalExpenses;

  const getStatusColor = (status: string) => {
    switch (status) {
      case "excellent":
        return "bg-green-600";
      case "good":
        return "bg-blue-600";
      case "warning":
        return "bg-yellow-600";
      case "critical":
        return "bg-red-600";
      default:
        return "bg-gray-500";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "excellent":
        return "Excelente";
      case "good":
        return "Bueno";
      case "warning":
        return "Atención";
      case "critical":
        return "Crítico";
      default:
        return "Desconocido";
    }
  };

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <div className="min-h-screen" style={{ backgroundColor: "#f5f1eb" }}>
          {/* Patrón decorativo inspirado en la imagen */}
          <div
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage: `radial-gradient(circle at 15% 25%, #d97706 2px, transparent 2px),
                             radial-gradient(circle at 85% 75%, #ea580c 1.5px, transparent 1.5px),
                             radial-gradient(circle at 45% 85%, #dc2626 1px, transparent 1px),
                             radial-gradient(circle at 75% 15%, #059669 1px, transparent 1px)`,
              backgroundSize:
                "120px 120px, 90px 90px, 150px 150px, 100px 100px",
            }}
          />

          <div className="relative z-10">
            {/* Header */}
            <header className="flex h-16 shrink-0 items-center gap-2 border-b border-amber-200/50 bg-white/90 backdrop-blur-sm px-4">
              <SidebarTrigger className="-ml-1" />
              <Separator orientation="vertical" className="mr-2 h-4" />
              <Breadcrumb>
                <BreadcrumbList>
                  <BreadcrumbItem>
                    <BreadcrumbPage className="text-amber-900 font-semibold">
                      Dashboard General
                    </BreadcrumbPage>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
              <div className="ml-auto flex items-center gap-2">
                <Button
                  onClick={() => {
                    localStorage.removeItem("isAuthenticated");
                    router.push("/login");
                  }}
                  variant="outline"
                  size="sm"
                  className="border-amber-300 bg-white/90 text-amber-800 hover:bg-amber-50"
                >
                  Cerrar Sesión
                </Button>
              </div>
            </header>

            <div className="p-6">
              {/* Welcome Section */}
              <div className="mb-8">
                <div className="bg-white/95 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-amber-200/50">
                  <h1 className="text-3xl font-bold text-amber-900 mb-2">
                    ¡Bienvenido de vuelta!
                  </h1>
                  <p className="text-amber-700">
                    Resumen general de todas tus operaciones ganaderas -{" "}
                    {new Date().toLocaleDateString("es-CO")}
                  </p>
                  {farms.length > 0 && (
                    <p className="text-sm text-amber-600 mt-2">
                      {farms.length} finca{farms.length > 1 ? "s" : ""}{" "}
                      registrada{farms.length > 1 ? "s" : ""}
                    </p>
                  )}
                </div>
              </div>

              {/* Mostrar mensaje si no hay fincas */}
              {farms.length === 0 ? (
                <div className="text-center bg-white/95 p-8 rounded-lg shadow-lg">
                  <p className="text-amber-800 text-lg mb-4">
                    No hay fincas registradas
                  </p>
                  <p className="text-amber-600">
                    Agrega tu primera finca para comenzar
                  </p>
                </div>
              ) : (
                <>
                  {/* KPI Cards */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <Card className="bg-white/95 backdrop-blur-sm border-amber-200/50 shadow-lg hover:shadow-xl transition-all duration-300">
                      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-amber-800">
                          Total Ganado
                        </CardTitle>
                        <div className="p-2 bg-gradient-to-br from-amber-100 to-amber-200 rounded-full">
                          <Cow className="h-4 w-4 text-amber-700" />
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold text-amber-900">
                          {totalCows}
                        </div>
                        <p className="text-xs text-amber-700">
                          Cabezas de ganado
                        </p>
                      </CardContent>
                    </Card>

                    <Card className="bg-white/95 backdrop-blur-sm border-orange-200/50 shadow-lg hover:shadow-xl transition-all duration-300">
                      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-orange-800">
                          Producción Diaria
                        </CardTitle>
                        <div className="p-2 bg-gradient-to-br from-orange-100 to-orange-200 rounded-full">
                          <Milk className="h-4 w-4 text-orange-700" />
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold text-orange-900">
                          {totalMilkProduction.toLocaleString()}
                        </div>
                        <p className="text-xs text-orange-700">
                          Litros por día
                        </p>
                      </CardContent>
                    </Card>

                    <Card className="bg-white/95 backdrop-blur-sm border-red-200/50 shadow-lg hover:shadow-xl transition-all duration-300">
                      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-red-800">
                          Ingresos Mensuales
                        </CardTitle>
                        <div className="p-2 bg-gradient-to-br from-red-100 to-red-200 rounded-full">
                          <DollarSign className="h-4 w-4 text-red-700" />
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold text-red-900">
                          ${(totalRevenue / 1000000).toFixed(1)}M
                        </div>
                        <p className="text-xs text-red-700">COP millones</p>
                      </CardContent>
                    </Card>

                    <Card className="bg-white/95 backdrop-blur-sm border-green-200/50 shadow-lg hover:shadow-xl transition-all duration-300">
                      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-green-800">
                          Ganancia Neta
                        </CardTitle>
                        <div className="p-2 bg-gradient-to-br from-green-100 to-green-200 rounded-full">
                          <TrendingUp className="h-4 w-4 text-green-700" />
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold text-green-900">
                          ${(netProfit / 1000000).toFixed(1)}M
                        </div>
                        <p className="text-xs text-green-700">COP millones</p>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Farms Grid */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                    {farms.map((farm) => (
                      <Card
                        key={farm.id}
                        className="bg-white/95 backdrop-blur-sm border-amber-200/50 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]"
                      >
                        <CardHeader>
                          <div className="flex items-center justify-between">
                            <div>
                              <CardTitle className="text-lg text-amber-900">
                                {farm.Nombre}
                              </CardTitle>
                              <CardDescription className="flex items-center gap-1 text-amber-700">
                                <MapPin className="h-3 w-3" />
                                {farm.Ubicacion}
                              </CardDescription>
                            </div>
                            <Badge
                              className={`${getStatusColor(
                                farm.Estado
                              )} text-white shadow-sm`}
                            >
                              {getStatusText(farm.Estado)}
                            </Badge>
                          </div>
                        </CardHeader>

                        <CardContent className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div className="text-center p-3 bg-gradient-to-br from-amber-50 to-amber-100 rounded-lg border border-amber-200/50">
                              <div className="text-2xl font-bold text-amber-900">
                                {farm.nvacas}
                              </div>
                              <div className="text-xs text-amber-700">
                                Vacas
                              </div>
                            </div>
                            <div className="text-center p-3 bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg border border-orange-200/50">
                              <div className="text-2xl font-bold text-orange-900">
                                {farm["Producción de Leche"]}
                              </div>
                              <div className="text-xs text-orange-700">
                                L/día
                              </div>
                            </div>
                          </div>

                          <div className="space-y-2 bg-white/70 p-3 rounded-lg border border-amber-100">
                            <div className="flex justify-between text-sm">
                              <span className="text-amber-800">Ingresos</span>
                              <span className="font-medium text-amber-900">
                                ${(farm.Ganacia / 1000000).toFixed(1)}M
                              </span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span className="text-red-800">Gastos</span>
                              <span className="font-medium text-red-900">
                                ${(farm.Gastos / 1000000).toFixed(1)}M
                              </span>
                            </div>
                            <div className="flex justify-between text-sm font-medium border-t pt-2">
                              <span className="text-green-800">Ganancia</span>
                              <span className="text-green-900">
                                $
                                {(
                                  (farm.Ganacia - farm.Gastos) /
                                  1000000
                                ).toFixed(1)}
                                M
                              </span>
                            </div>
                          </div>

                          {/* Nota: Removí el campo staff ya que no existe en tu tabla de Supabase */}

                          <Link href={`/farm/${farm.id}`}>
                            <Button className="w-full bg-gradient-to-r from-amber-600 to-orange-700 hover:from-amber-700 hover:to-orange-800 shadow-lg text-white">
                              Ver Detalles
                            </Button>
                          </Link>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
