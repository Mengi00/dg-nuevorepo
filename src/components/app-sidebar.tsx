"use client";

import * as React from "react";
import { MilkIcon as Cow, Home, Settings, MapPin } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { GetFinca } from "@/lib/supabase";

// Interfaz Farm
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

// Datos de navegación estática
const navigationData = {
  main: [
    {
      title: "Dashboard",
      url: "/dashboard",
      icon: Home,
      badge: null,
    },
  ],
  management: [],
};

const getStatusColor = (status: string) => {
  switch (status) {
    case "excellent":
      return "bg-green-500";
    case "good":
      return "bg-blue-500";
    case "warning":
      return "bg-yellow-500";
    case "critical":
      return "bg-red-500";
    default:
      return "bg-gray-500";
  }
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const pathname = usePathname();
  const [farms, setFarms] = React.useState<Farm[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    async function loadFarms() {
      try {
        const data = await GetFinca();
        setFarms(data);
      } catch (err) {
        console.error("Error cargando fincas:", err);
      } finally {
        setLoading(false);
      }
    }

    loadFarms();
  }, []);

  return (
    <Sidebar
      {...props}
      className="border-r border-amber-200/50"
      style={{ backgroundColor: "#f9f6f0" }}
    >
      <SidebarHeader className="border-b border-amber-200/50 p-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-amber-600 to-orange-700 rounded-full flex items-center justify-center shadow-lg">
            <Cow className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-amber-900">
              Despertar Ganadero
            </h2>
            <p className="text-xs text-amber-700">Gestión Ganadera</p>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent className="px-2">
        {/* Navegación Principal */}
        <SidebarGroup>
          <SidebarGroupLabel className="text-amber-800 font-semibold">
            Navegación Principal
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navigationData.main.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname === item.url}
                    className="hover:bg-amber-100/50 data-[active=true]:bg-gradient-to-r data-[active=true]:from-amber-600 data-[active=true]:to-orange-700 data-[active=true]:text-white"
                  >
                    <Link href={item.url} className="flex items-center gap-3">
                      <item.icon className="w-4 h-4" />
                      <span>{item.title}</span>
                      {item.badge && (
                        <Badge className="ml-auto bg-amber-600 text-white text-xs">
                          {item.badge}
                        </Badge>
                      )}
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Fincas */}
        <SidebarGroup>
          <SidebarGroupLabel className="text-amber-800 font-semibold flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            Mis Fincas
            {!loading && farms.length > 0 && (
              <Badge className="ml-auto bg-amber-600 text-white text-xs">
                {farms.length}
              </Badge>
            )}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {loading ? (
                <SidebarMenuItem>
                  <div className="flex items-center gap-3 p-2 text-amber-600">
                    <div className="w-2 h-2 rounded-full bg-gray-300 animate-pulse" />
                    <div className="text-sm">Cargando fincas...</div>
                  </div>
                </SidebarMenuItem>
              ) : farms.length === 0 ? (
                <SidebarMenuItem>
                  <div className="flex items-center gap-3 p-2 text-amber-600">
                    <div className="w-2 h-2 rounded-full bg-gray-300" />
                    <div className="text-sm">No hay fincas registradas</div>
                  </div>
                </SidebarMenuItem>
              ) : (
                farms.map((farm) => (
                  <SidebarMenuItem key={farm.id}>
                    <SidebarMenuButton
                      asChild
                      isActive={pathname === `/farm/${farm.id}`}
                      className="hover:bg-amber-100/50 data-[active=true]:bg-gradient-to-r data-[active=true]:from-amber-600 data-[active=true]:to-orange-700 data-[active=true]:text-white"
                    >
                      <Link
                        href={`/farm/${farm.id}`}
                        className="flex items-center gap-3"
                      >
                        <div
                          className={`w-2 h-2 rounded-full ${getStatusColor(
                            farm.Estado
                          )}`}
                        />
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-medium truncate">
                            {farm.Nombre}
                          </div>
                          <div className="text-xs text-amber-600 truncate">
                            {farm.Ubicacion}
                          </div>
                        </div>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))
              )}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Gestión */}
        <SidebarGroup>
          <SidebarGroupLabel className="text-amber-800 font-semibold">
            {/* Gestión */}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            {/* <SidebarMenu>
              {navigationData.management.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname === item.url}
                    className="hover:bg-amber-100/50 data-[active=true]:bg-gradient-to-r data-[active=true]:from-amber-600 data-[active=true]:to-orange-700 data-[active=true]:text-white"
                  >
                    <Link href={item.url} className="flex items-center gap-3">
                      <item.icon className="w-4 h-4" />
                      <span>{item.title}</span>
                      {item.badge && (
                        <Badge className="ml-auto bg-red-500 text-white text-xs">
                          {item.badge}
                        </Badge>
                      )}
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu> */}
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-amber-200/50 p-4">
        <SidebarMenu>
          <SidebarMenuItem>
            <div className="flex items-center gap-3 p-2 rounded-lg bg-white/50">
              <Avatar className="w-8 h-8">
                <AvatarImage src="/placeholder.svg?height=32&width=32" />
                <AvatarFallback className="bg-amber-600 text-white text-sm">
                  JD
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-amber-900">
                  Juan Díaz
                </div>
                <div className="text-xs text-amber-700">Administrador</div>
              </div>
            </div>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton asChild className="hover:bg-amber-100/50">
              <Link href="/settings" className="flex items-center gap-3">
                <Settings className="w-4 h-4" />
                <span>Configuración</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}
