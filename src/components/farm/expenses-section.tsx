"use client";

import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Edit, Trash2, Users, ShoppingCart, Milk } from "lucide-react";
import { GetPersonal, GetOrdenes } from "@/lib/supabase";

// Interfaces basadas en las tablas de Supabase
interface Personal {
  id: number;
  Nombre: string;
  Cargo: string;
  Salario: number;
  Estado: string;
  Finca_id: number;
  created_at?: string;
}

interface Orden {
  id: number;
  proveedor: string;
  descripcion: string;
  monto: number;
  estado: string;
  Fecha: string;
  Finca_id: number;
  created_at?: string;
}

interface ExpensesSectionProps {
  farmId: number;
}

export function ExpensesSection({ farmId }: ExpensesSectionProps) {
  const [personal, setPersonal] = useState<Personal[]>([]);
  const [ordenes, setOrdenes] = useState<Orden[]>([]);
  const [loading, setLoading] = useState(true);
  const [milkLiters, setMilkLiters] = useState(2400);
  const [isStaffDialogOpen, setIsStaffDialogOpen] = useState(false);
  const [isOrderDialogOpen, setIsOrderDialogOpen] = useState(false);
  const [editingStaff, setEditingStaff] = useState<Personal | null>(null);
  const [editingOrder, setEditingOrder] = useState<Orden | null>(null);

  // Cargar datos de Supabase
  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        const [personalData, ordenesData] = await Promise.all([
          GetPersonal(),
          GetOrdenes(),
        ]);

        // Filtrar por finca
        const filteredPersonal = personalData.filter(
          (p: Personal) => p.Finca_id === farmId
        );
        const filteredOrdenes = ordenesData.filter(
          (o: Orden) => o.Finca_id === farmId
        );

        setPersonal(filteredPersonal);
        setOrdenes(filteredOrdenes);
      } catch (error) {
        console.error("Error cargando datos:", error);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, [farmId]);

  // Cálculos
  const totalSalaries = personal
    .filter((p) => p.Estado.toLowerCase() === "activo")
    .reduce((sum, p) => sum + p.Salario, 0);

  const totalOrders = ordenes
    .filter((o) => o.estado.toLowerCase() !== "cancelado")
    .reduce((sum, o) => sum + o.monto, 0);

  const handleAddStaff = async (
    newStaff: Omit<Personal, "id" | "created_at">
  ) => {
    // Aquí implementarías la función para agregar en Supabase
    // Por ahora solo actualizamos el estado local
    const id = Date.now();
    setPersonal([...personal, { ...newStaff, id }]);
    setIsStaffDialogOpen(false);
  };

  const handleEditStaff = async (updatedStaff: Personal) => {
    // Aquí implementarías la función para actualizar en Supabase
    setPersonal(
      personal.map((p) => (p.id === updatedStaff.id ? updatedStaff : p))
    );
    setEditingStaff(null);
    setIsStaffDialogOpen(false);
  };

  const handleDeleteStaff = async (id: number) => {
    // Aquí implementarías la función para eliminar en Supabase
    setPersonal(personal.filter((p) => p.id !== id));
  };

  const handleAddOrder = async (newOrder: Omit<Orden, "id" | "created_at">) => {
    // Aquí implementarías la función para agregar en Supabase
    const id = Date.now();
    setOrdenes([...ordenes, { ...newOrder, id }]);
    setIsOrderDialogOpen(false);
  };

  const handleEditOrder = async (updatedOrder: Orden) => {
    // Aquí implementarías la función para actualizar en Supabase
    setOrdenes(
      ordenes.map((o) => (o.id === updatedOrder.id ? updatedOrder : o))
    );
    setEditingOrder(null);
    setIsOrderDialogOpen(false);
  };

  const handleDeleteOrder = async (id: number) => {
    // Aquí implementarías la función para eliminar en Supabase
    setOrdenes(ordenes.filter((o) => o.id !== id));
  };

  const getStatusColor = (status: string) => {
    const statusLower = status.toLowerCase();
    switch (statusLower) {
      case "activo":
      case "entregado":
        return "bg-green-500";
      case "pendiente":
        return "bg-yellow-500";
      case "inactivo":
      case "cancelado":
        return "bg-red-500";
      default:
        return "bg-gray-500";
    }
  };

  const getStatusText = (status: string) => {
    const statusLower = status.toLowerCase();
    switch (statusLower) {
      case "activo":
        return "Activo";
      case "inactivo":
        return "Inactivo";
      case "entregado":
        return "Entregado";
      case "pendiente":
        return "Pendiente";
      case "cancelado":
        return "Cancelado";
      default:
        return status;
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="animate-pulse">
              <CardHeader>
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
              </CardHeader>
              <CardContent>
                <div className="h-8 bg-gray-200 rounded w-1/2 mb-2"></div>
                <div className="h-3 bg-gray-200 rounded w-2/3"></div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-gradient-to-br from-amber-50 to-amber-100 border-amber-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-amber-800">
              Nómina Mensual
            </CardTitle>
            <Users className="h-4 w-4 text-amber-700" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-amber-900">
              ${(totalSalaries / 1000000).toFixed(1)}M
            </div>
            <p className="text-xs text-amber-700">
              {
                personal.filter((p) => p.Estado.toLowerCase() === "activo")
                  .length
              }{" "}
              empleados activos
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-orange-800">
              Pedidos Activos
            </CardTitle>
            <ShoppingCart className="h-4 w-4 text-orange-700" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-900">
              ${(totalOrders / 1000000).toFixed(1)}M
            </div>
            <p className="text-xs text-orange-700">
              {
                ordenes.filter((o) => o.estado.toLowerCase() !== "cancelado")
                  .length
              }{" "}
              pedidos
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-red-50 to-red-100 border-red-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-red-800">
              Producción Diaria
            </CardTitle>
            <Milk className="h-4 w-4 text-red-700" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-900">
              {milkLiters.toLocaleString()}
            </div>
            <p className="text-xs text-red-700">Litros por día</p>
          </CardContent>
        </Card>
      </div>

      {/* Staff Section */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-amber-900">Personal</CardTitle>
              <CardDescription>
                Gestión del personal de la finca
              </CardDescription>
            </div>
            <Dialog
              open={isStaffDialogOpen}
              onOpenChange={setIsStaffDialogOpen}
            >
              <DialogTrigger asChild>
                <Button className="bg-amber-700 hover:bg-amber-800">
                  <Plus className="h-4 w-4 mr-2" />
                  Agregar Personal
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>
                    {editingStaff ? "Editar" : "Agregar"} Personal
                  </DialogTitle>
                </DialogHeader>
                <StaffForm
                  staff={editingStaff}
                  farmId={farmId}
                  onSubmit={editingStaff ? handleEditStaff : handleAddStaff}
                  onCancel={() => {
                    setEditingStaff(null);
                    setIsStaffDialogOpen(false);
                  }}
                />
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {personal.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                No hay personal registrado para esta finca
              </div>
            ) : (
              personal.map((person) => (
                <div
                  key={person.id}
                  className="flex items-center justify-between p-4 border rounded-lg"
                >
                  <div className="flex items-center gap-4">
                    <div>
                      <h4 className="font-medium text-amber-900">
                        {person.Nombre}
                      </h4>
                      <p className="text-sm text-amber-700">{person.Cargo}</p>
                    </div>
                    <Badge
                      className={`${getStatusColor(person.Estado)} text-white`}
                    >
                      {getStatusText(person.Estado)}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="font-medium text-amber-900">
                        ${person.Salario.toLocaleString()}
                      </p>
                      <p className="text-sm text-amber-700">COP/mes</p>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          setEditingStaff(person);
                          setIsStaffDialogOpen(true);
                        }}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleDeleteStaff(person.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>

      {/* Orders Section */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-amber-900">Pedidos</CardTitle>
              <CardDescription>
                Gestión de pedidos y suministros
              </CardDescription>
            </div>
            <Dialog
              open={isOrderDialogOpen}
              onOpenChange={setIsOrderDialogOpen}
            >
              <DialogTrigger asChild>
                <Button className="bg-amber-700 hover:bg-amber-800">
                  <Plus className="h-4 w-4 mr-2" />
                  Agregar Pedido
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>
                    {editingOrder ? "Editar" : "Agregar"} Pedido
                  </DialogTitle>
                </DialogHeader>
                <OrderForm
                  order={editingOrder}
                  farmId={farmId}
                  onSubmit={editingOrder ? handleEditOrder : handleAddOrder}
                  onCancel={() => {
                    setEditingOrder(null);
                    setIsOrderDialogOpen(false);
                  }}
                />
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {ordenes.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                No hay pedidos registrados para esta finca
              </div>
            ) : (
              ordenes.map((orden) => (
                <div
                  key={orden.id}
                  className="flex items-center justify-between p-4 border rounded-lg"
                >
                  <div className="flex items-center gap-4">
                    <div>
                      <h4 className="font-medium text-green-800">
                        {orden.proveedor}
                      </h4>
                      <p className="text-sm text-green-600">
                        {orden.descripcion}
                      </p>
                      <p className="text-xs text-gray-500">
                        {new Date(orden.Fecha).toLocaleDateString("es-CO")}
                      </p>
                    </div>
                    <Badge
                      className={`${getStatusColor(orden.estado)} text-white`}
                    >
                      {getStatusText(orden.estado)}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="font-medium text-green-800">
                        ${orden.monto.toLocaleString()}
                      </p>
                      <p className="text-sm text-green-600">COP</p>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          setEditingOrder(orden);
                          setIsOrderDialogOpen(true);
                        }}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleDeleteOrder(orden.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>

      {/* Milk Production */}
      <Card>
        <CardHeader>
          <CardTitle className="text-amber-900">Producción de Leche</CardTitle>
          <CardDescription>Litros producidos diariamente</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            <Label htmlFor="milk-liters">Litros diarios:</Label>
            <Input
              id="milk-liters"
              type="number"
              value={milkLiters}
              onChange={(e) => setMilkLiters(Number(e.target.value))}
              className="w-32"
            />
            <Button
              onClick={() => {
                /* Save milk production */
              }}
            >
              Actualizar
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function StaffForm({
  staff,
  farmId,
  onSubmit,
  onCancel,
}: {
  staff: Personal | null;
  farmId: number;
  onSubmit: (staff: Personal | Omit<Personal, "id" | "created_at">) => void;
  onCancel: () => void;
}) {
  const [formData, setFormData] = useState({
    Nombre: staff?.Nombre || "",
    Cargo: staff?.Cargo || "",
    Salario: staff?.Salario || 0,
    Estado: staff?.Estado || "Activo",
    Finca_id: farmId,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (staff) {
      onSubmit({ ...staff, ...formData });
    } else {
      onSubmit(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label htmlFor="nombre">Nombre</Label>
        <Input
          id="nombre"
          value={formData.Nombre}
          onChange={(e) => setFormData({ ...formData, Nombre: e.target.value })}
          required
        />
      </div>
      <div>
        <Label htmlFor="cargo">Cargo</Label>
        <Input
          id="cargo"
          value={formData.Cargo}
          onChange={(e) => setFormData({ ...formData, Cargo: e.target.value })}
          required
        />
      </div>
      <div>
        <Label htmlFor="salario">Salario (COP)</Label>
        <Input
          id="salario"
          type="number"
          value={formData.Salario}
          onChange={(e) =>
            setFormData({ ...formData, Salario: Number(e.target.value) })
          }
          required
        />
      </div>
      <div>
        <Label htmlFor="estado">Estado</Label>
        <Select
          value={formData.Estado}
          onValueChange={(value) => setFormData({ ...formData, Estado: value })}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Activo">Activo</SelectItem>
            <SelectItem value="Inactivo">Inactivo</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <DialogFooter>
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancelar
        </Button>
        <Button type="submit" className="bg-amber-700 hover:bg-amber-800">
          {staff ? "Actualizar" : "Agregar"}
        </Button>
      </DialogFooter>
    </form>
  );
}

function OrderForm({
  order,
  farmId,
  onSubmit,
  onCancel,
}: {
  order: Orden | null;
  farmId: number;
  onSubmit: (order: Orden | Omit<Orden, "id" | "created_at">) => void;
  onCancel: () => void;
}) {
  const [formData, setFormData] = useState({
    proveedor: order?.proveedor || "",
    descripcion: order?.descripcion || "",
    monto: order?.monto || 0,
    estado: order?.estado || "Pendiente",
    Fecha: order?.Fecha
      ? order.Fecha.split("T")[0]
      : new Date().toISOString().split("T")[0],
    Finca_id: farmId,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (order) {
      onSubmit({ ...order, ...formData });
    } else {
      onSubmit(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label htmlFor="proveedor">Proveedor</Label>
        <Input
          id="proveedor"
          value={formData.proveedor}
          onChange={(e) =>
            setFormData({ ...formData, proveedor: e.target.value })
          }
          required
        />
      </div>
      <div>
        <Label htmlFor="descripcion">Descripción</Label>
        <Textarea
          id="descripcion"
          value={formData.descripcion}
          onChange={(e) =>
            setFormData({ ...formData, descripcion: e.target.value })
          }
          required
        />
      </div>
      <div>
        <Label htmlFor="monto">Monto (COP)</Label>
        <Input
          id="monto"
          type="number"
          value={formData.monto}
          onChange={(e) =>
            setFormData({ ...formData, monto: Number(e.target.value) })
          }
          required
        />
      </div>
      <div>
        <Label htmlFor="fecha">Fecha</Label>
        <Input
          id="fecha"
          type="date"
          value={formData.Fecha}
          onChange={(e) => setFormData({ ...formData, Fecha: e.target.value })}
          required
        />
      </div>
      <div>
        <Label htmlFor="estado">Estado</Label>
        <Select
          value={formData.estado}
          onValueChange={(value) => setFormData({ ...formData, estado: value })}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Pendiente">Pendiente</SelectItem>
            <SelectItem value="Entregado">Entregado</SelectItem>
            <SelectItem value="Cancelado">Cancelado</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <DialogFooter>
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancelar
        </Button>
        <Button type="submit" className="bg-green-600 hover:bg-green-700">
          {order ? "Actualizar" : "Agregar"}
        </Button>
      </DialogFooter>
    </form>
  );
}
