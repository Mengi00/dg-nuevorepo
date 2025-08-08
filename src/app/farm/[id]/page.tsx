"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ArrowLeft,
  MilkIcon as Cow,
  DollarSign,
  Users,
  Package,
  Plus,
  Edit,
  Trash2,
  Milk,
} from "lucide-react";
import Link from "next/link";
import { ExpensesSection } from "@/components/farm/expenses-section";
import { InventorySection } from "@/components/farm/inventory-section";
import { IncomeSection } from "@/components/farm/income-section";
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
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { GetFinca } from "@/lib/supabase";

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

export default function FarmDetailPage() {
  const router = useRouter();
  const params = useParams();
  const [farms, setFarms] = useState<Farm[]>([]);
  const [selectedFarm, setSelectedFarm] = useState<Farm | null>(null);

  useEffect(() => {
    const isAuthenticated = localStorage.getItem("isAuthenticated");
    if (!isAuthenticated) {
      router.push("/login");
      return;
    }

    // Cargar datos de Supabase
    async function loadFarms() {
      try {
        const data = await GetFinca();
        setFarms(data);

        // Si tienes un parámetro de ID en la URL, encuentra la finca específica
        if (params?.id) {
          const farm = data.find(
            (f: Farm) => f.id === parseInt(params.id as string)
          );
          setSelectedFarm(farm || null);
        } else if (data.length > 0) {
          // Si no hay ID, toma la primera finca
          setSelectedFarm(data[0]);
        }
      } catch (err) {
        console.error("Error cargando fincas:", err);
      }
    }

    loadFarms();
  }, [router, params]);

  if (!selectedFarm) {
    return (
      <SidebarProvider>
        <AppSidebar />
        <SidebarInset>
          <div
            className="min-h-screen flex items-center justify-center"
            style={{ backgroundColor: "#f5f1eb" }}
          >
            <div className="text-center bg-white/95 backdrop-blur-sm p-8 rounded-xl shadow-lg border border-amber-200/50">
              <h2 className="text-2xl font-bold text-amber-900 mb-4">
                Finca no encontrada
              </h2>
              <Link href="/dashboard">
                <Button className="bg-gradient-to-r from-amber-600 to-orange-700 hover:from-amber-700 hover:to-orange-800 text-white">
                  Volver al Dashboard
                </Button>
              </Link>
            </div>
          </div>
        </SidebarInset>
      </SidebarProvider>
    );
  }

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
          {/* Patrón decorativo consistente */}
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
                    <BreadcrumbLink
                      href="/dashboard"
                      className="text-amber-700"
                    >
                      Dashboard
                    </BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbPage className="text-amber-900 font-semibold">
                      {selectedFarm.Nombre}
                    </BreadcrumbPage>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
              <div className="ml-auto">
                <Badge
                  className={`${getStatusColor(
                    selectedFarm.Estado
                  )} text-white shadow-sm`}
                >
                  {getStatusText(selectedFarm.Estado)}
                </Badge>
              </div>
            </header>

            <div className="p-6">
              {/* Farm Header */}
              <div className="mb-8">
                <div className="bg-white/95 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-amber-200/50">
                  <h1 className="text-3xl font-bold text-amber-900 mb-2">
                    {selectedFarm.Nombre}
                  </h1>
                  <p className="text-amber-700">{selectedFarm.Ubicacion}</p>
                </div>
              </div>

              {/* KPI Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <Card className="bg-white/95 backdrop-blur-sm border-green-200/50 shadow-lg">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-green-800">
                      Total Ganado
                    </CardTitle>
                    <div className="p-2 bg-gradient-to-br from-green-100 to-green-200 rounded-full">
                      <Cow className="h-4 w-4 text-green-700" />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-green-900">
                      {selectedFarm.nvacas}
                    </div>
                    <p className="text-xs text-green-700">Cabezas de ganado</p>
                  </CardContent>
                </Card>

                <Card className="bg-white/95 backdrop-blur-sm border-blue-200/50 shadow-lg">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-blue-800">
                      Producción Diaria
                    </CardTitle>
                    <div className="p-2 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full">
                      <Milk className="h-4 w-4 text-blue-700" />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-blue-900">
                      {selectedFarm["Producción de Leche"]}
                    </div>
                    <p className="text-xs text-blue-700">Litros por día</p>
                  </CardContent>
                </Card>

                <Card className="bg-white/95 backdrop-blur-sm border-amber-200/50 shadow-lg">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-amber-800">
                      Ganancias
                    </CardTitle>
                    <div className="p-2 bg-gradient-to-br from-amber-100 to-amber-200 rounded-full">
                      <DollarSign className="h-4 w-4 text-amber-700" />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-amber-900">
                      ${(selectedFarm.Ganacia / 1000000).toFixed(1)}M
                    </div>
                    <p className="text-xs text-amber-700">COP millones</p>
                  </CardContent>
                </Card>

                <Card className="bg-white/95 backdrop-blur-sm border-red-200/50 shadow-lg">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-red-800">
                      Gastos
                    </CardTitle>
                    <div className="p-2 bg-gradient-to-br from-red-100 to-red-200 rounded-full">
                      <Package className="h-4 w-4 text-red-700" />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-red-900">
                      ${(selectedFarm.Gastos / 1000000).toFixed(1)}M
                    </div>
                    <p className="text-xs text-red-700">COP millones</p>
                  </CardContent>
                </Card>
              </div>

              {/* Tabs Section */}
              <Card className="bg-white/95 backdrop-blur-sm border-amber-200/50 shadow-lg">
                <Tabs defaultValue="expenses" className="w-full">
                  <TabsList className="grid w-full grid-cols-3 bg-gradient-to-r from-amber-50/80 to-orange-50/80 border-b border-amber-200/50">
                    <TabsTrigger
                      value="expenses"
                      className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-amber-600 data-[state=active]:to-orange-700 data-[state=active]:text-white data-[state=active]:shadow-md"
                    >
                      Gastos
                    </TabsTrigger>
                    <TabsTrigger
                      value="inventory"
                      className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-amber-600 data-[state=active]:to-orange-700 data-[state=active]:text-white data-[state=active]:shadow-md"
                    >
                      Inventario
                    </TabsTrigger>
                    <TabsTrigger
                      value="income"
                      className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-amber-600 data-[state=active]:to-orange-700 data-[state=active]:text-white data-[state=active]:shadow-md"
                    >
                      Ingresos
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="expenses" className="mt-6">
                    <ExpensesSection farmId={selectedFarm.id} />
                  </TabsContent>

                  <TabsContent value="inventory" className="mt-6">
                    <InventorySection farmId={selectedFarm.id} />
                  </TabsContent>

                  <TabsContent value="income" className="mt-6">
                    <IncomeSection farmId={selectedFarm.id} />
                  </TabsContent>
                </Tabs>
              </Card>
            </div>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
