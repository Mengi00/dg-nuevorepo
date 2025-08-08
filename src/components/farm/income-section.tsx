"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Plus, Edit, Trash2, DollarSign, Milk, TrendingUp, Users } from 'lucide-react'

interface MilkSale {
  id: string
  buyer: string
  liters: number
  pricePerLiter: number
  totalAmount: number
  date: string
  status: "pending" | "paid" | "overdue"
  paymentMethod: string
}

interface OtherIncome {
  id: string
  description: string
  amount: number
  date: string
  category: string
  status: "received" | "pending"
}

interface IncomeSectionProps {
  farmId: string
}

export function IncomeSection({ farmId }: IncomeSectionProps) {
  const [milkSales, setMilkSales] = useState<MilkSale[]>([
    { 
      id: "1", 
      buyer: "Lácteos del Valle", 
      liters: 1200, 
      pricePerLiter: 1800, 
      totalAmount: 2160000, 
      date: "2024-01-15", 
      status: "paid",
      paymentMethod: "Transferencia"
    },
    { 
      id: "2", 
      buyer: "Cooperativa Lechera", 
      liters: 800, 
      pricePerLiter: 1750, 
      totalAmount: 1400000, 
      date: "2024-01-20", 
      status: "pending",
      paymentMethod: "Cheque"
    },
  ])

  const [otherIncomes, setOtherIncomes] = useState<OtherIncome[]>([
    { id: "1", description: "Venta de ternero", amount: 2500000, date: "2024-01-10", category: "Ganado", status: "received" },
    { id: "2", description: "Alquiler de pastizal", amount: 800000, date: "2024-01-05", category: "Servicios", status: "received" },
  ])

  const [isMilkDialogOpen, setIsMilkDialogOpen] = useState(false)
  const [isIncomeDialogOpen, setIsIncomeDialogOpen] = useState(false)
  const [editingMilk, setEditingMilk] = useState<MilkSale | null>(null)
  const [editingIncome, setEditingIncome] = useState<OtherIncome | null>(null)

  const totalMilkRevenue = milkSales.reduce((sum, sale) => sum + sale.totalAmount, 0)
  const totalOtherIncome = otherIncomes.reduce((sum, income) => sum + income.amount, 0)
  const totalRevenue = totalMilkRevenue + totalOtherIncome
  const totalLitersSold = milkSales.reduce((sum, sale) => sum + sale.liters, 0)
  const averagePricePerLiter = totalLitersSold > 0 ? totalMilkRevenue / totalLitersSold : 0

  const handleAddMilkSale = (newSale: Omit<MilkSale, "id">) => {
    const id = Date.now().toString()
    setMilkSales([...milkSales, { ...newSale, id }])
    setIsMilkDialogOpen(false)
  }

  const handleEditMilkSale = (updatedSale: MilkSale) => {
    setMilkSales(milkSales.map(sale => sale.id === updatedSale.id ? updatedSale : sale))
    setEditingMilk(null)
    setIsMilkDialogOpen(false)
  }

  const handleDeleteMilkSale = (id: string) => {
    setMilkSales(milkSales.filter(sale => sale.id !== id))
  }

  const handleAddOtherIncome = (newIncome: Omit<OtherIncome, "id">) => {
    const id = Date.now().toString()
    setOtherIncomes([...otherIncomes, { ...newIncome, id }])
    setIsIncomeDialogOpen(false)
  }

  const handleEditOtherIncome = (updatedIncome: OtherIncome) => {
    setOtherIncomes(otherIncomes.map(income => income.id === updatedIncome.id ? updatedIncome : income))
    setEditingIncome(null)
    setIsIncomeDialogOpen(false)
  }

  const handleDeleteOtherIncome = (id: string) => {
    setOtherIncomes(otherIncomes.filter(income => income.id !== id))
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "paid": case "received": return "bg-green-500"
      case "pending": return "bg-yellow-500"
      case "overdue": return "bg-red-500"
      default: return "bg-gray-500"
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case "paid": return "Pagado"
      case "pending": return "Pendiente"
      case "overdue": return "Vencido"
      case "received": return "Recibido"
      default: return status
    }
  }

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-amber-50 to-amber-100 border-amber-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-amber-800">Ingresos Totales</CardTitle>
            <DollarSign className="h-4 w-4 text-amber-700" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-amber-900">
              ${(totalRevenue / 1000000).toFixed(1)}M
            </div>
            <p className="text-xs text-amber-700">COP este mes</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-orange-800">Ventas de Leche</CardTitle>
            <Milk className="h-4 w-4 text-orange-700" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-900">
              ${(totalMilkRevenue / 1000000).toFixed(1)}M
            </div>
            <p className="text-xs text-orange-700">{totalLitersSold.toLocaleString()} litros</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-red-50 to-red-100 border-red-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-red-800">Precio Promedio</CardTitle>
            <TrendingUp className="h-4 w-4 text-red-700" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-900">
              ${Math.round(averagePricePerLiter)}
            </div>
            <p className="text-xs text-red-700">COP por litro</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 border-yellow-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-yellow-800">Otros Ingresos</CardTitle>
            <DollarSign className="h-4 w-4 text-yellow-700" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-900">
              ${(totalOtherIncome / 1000000).toFixed(1)}M
            </div>
            <p className="text-xs text-yellow-700">{otherIncomes.length} conceptos</p>
          </CardContent>
        </Card>
      </div>

      {/* Milk Sales Section */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-amber-900">Ventas de Leche</CardTitle>
              <CardDescription>Registro de ventas de leche por comprador</CardDescription>
            </div>
            <Dialog open={isMilkDialogOpen} onOpenChange={setIsMilkDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-amber-700 hover:bg-amber-800">
                  <Plus className="h-4 w-4 mr-2" />
                  Agregar Venta
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>{editingMilk ? "Editar" : "Agregar"} Venta de Leche</DialogTitle>
                </DialogHeader>
                <MilkSaleForm
                  sale={editingMilk}
                  onSubmit={editingMilk ? handleEditMilkSale : handleAddMilkSale}
                  onCancel={() => {
                    setEditingMilk(null)
                    setIsMilkDialogOpen(false)
                  }}
                />
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {milkSales.map((sale) => (
              <div key={sale.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-4">
                  <div>
                    <h4 className="font-medium text-amber-900">{sale.buyer}</h4>
                    <p className="text-sm text-amber-700">
                      {sale.liters.toLocaleString()} litros × ${sale.pricePerLiter}
                    </p>
                    <p className="text-xs text-gray-500">
                      {sale.date} - {sale.paymentMethod}
                    </p>
                  </div>
                  <Badge className={`${getStatusColor(sale.status)} text-white`}>
                    {getStatusText(sale.status)}
                  </Badge>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="font-medium text-amber-900">
                      ${sale.totalAmount.toLocaleString()}
                    </p>
                    <p className="text-sm text-amber-700">COP</p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        setEditingMilk(sale)
                        setIsMilkDialogOpen(true)
                      }}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleDeleteMilkSale(sale.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Other Income Section */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-amber-900">Otros Ingresos</CardTitle>
              <CardDescription>Ingresos adicionales de la finca</CardDescription>
            </div>
            <Dialog open={isIncomeDialogOpen} onOpenChange={setIsIncomeDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-amber-700 hover:bg-amber-800">
                  <Plus className="h-4 w-4 mr-2" />
                  Agregar Ingreso
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>{editingIncome ? "Editar" : "Agregar"} Ingreso</DialogTitle>
                </DialogHeader>
                <OtherIncomeForm
                  income={editingIncome}
                  onSubmit={editingIncome ? handleEditOtherIncome : handleAddOtherIncome}
                  onCancel={() => {
                    setEditingIncome(null)
                    setIsIncomeDialogOpen(false)
                  }}
                />
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {otherIncomes.map((income) => (
              <div key={income.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-4">
                  <div>
                    <h4 className="font-medium text-amber-900">{income.description}</h4>
                    <p className="text-sm text-amber-700">{income.category}</p>
                    <p className="text-xs text-gray-500">{income.date}</p>
                  </div>
                  <Badge className={`${getStatusColor(income.status)} text-white`}>
                    {getStatusText(income.status)}
                  </Badge>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="font-medium text-amber-900">
                      ${income.amount.toLocaleString()}
                    </p>
                    <p className="text-sm text-amber-700">COP</p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        setEditingIncome(income)
                        setIsIncomeDialogOpen(true)
                      }}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleDeleteOtherIncome(income.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function MilkSaleForm({ 
  sale, 
  onSubmit, 
  onCancel 
}: { 
  sale: MilkSale | null
  onSubmit: (sale: MilkSale | Omit<MilkSale, "id">) => void
  onCancel: () => void 
}) {
  const [formData, setFormData] = useState({
    buyer: sale?.buyer || "",
    liters: sale?.liters || 0,
    pricePerLiter: sale?.pricePerLiter || 0,
    totalAmount: sale?.totalAmount || 0,
    date: sale?.date || new Date().toISOString().split('T')[0],
    status: sale?.status || "pending" as const,
    paymentMethod: sale?.paymentMethod || ""
  })

  // Calculate total amount when liters or price changes
  const updateTotalAmount = (liters: number, pricePerLiter: number) => {
    const total = liters * pricePerLiter
    setFormData(prev => ({ ...prev, totalAmount: total }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (sale) {
      onSubmit({ ...sale, ...formData })
    } else {
      onSubmit(formData)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label htmlFor="buyer">Comprador</Label>
        <Input
          id="buyer"
          value={formData.buyer}
          onChange={(e) => setFormData({ ...formData, buyer: e.target.value })}
          required
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="liters">Litros</Label>
          <Input
            id="liters"
            type="number"
            value={formData.liters}
            onChange={(e) => {
              const liters = Number(e.target.value)
              setFormData({ ...formData, liters })
              updateTotalAmount(liters, formData.pricePerLiter)
            }}
            required
          />
        </div>
        <div>
          <Label htmlFor="pricePerLiter">Precio por Litro (COP)</Label>
          <Input
            id="pricePerLiter"
            type="number"
            value={formData.pricePerLiter}
            onChange={(e) => {
              const price = Number(e.target.value)
              setFormData({ ...formData, pricePerLiter: price })
              updateTotalAmount(formData.liters, price)
            }}
            required
          />
        </div>
      </div>
      <div>
        <Label htmlFor="totalAmount">Total (COP)</Label>
        <Input
          id="totalAmount"
          type="number"
          value={formData.totalAmount}
          readOnly
          className="bg-gray-50"
        />
      </div>
      <div>
        <Label htmlFor="date">Fecha</Label>
        <Input
          id="date"
          type="date"
          value={formData.date}
          onChange={(e) => setFormData({ ...formData, date: e.target.value })}
          required
        />
      </div>
      <div>
        <Label htmlFor="paymentMethod">Método de Pago</Label>
        <Select value={formData.paymentMethod} onValueChange={(value) => setFormData({ ...formData, paymentMethod: value })}>
          <SelectTrigger>
            <SelectValue placeholder="Seleccionar método" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Efectivo">Efectivo</SelectItem>
            <SelectItem value="Transferencia">Transferencia</SelectItem>
            <SelectItem value="Cheque">Cheque</SelectItem>
            <SelectItem value="Consignación">Consignación</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div>
        <Label htmlFor="status">Estado</Label>
        <Select value={formData.status} onValueChange={(value: "pending" | "paid" | "overdue") => setFormData({ ...formData, status: value })}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="pending">Pendiente</SelectItem>
            <SelectItem value="paid">Pagado</SelectItem>
            <SelectItem value="overdue">Vencido</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <DialogFooter>
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancelar
        </Button>
        <Button type="submit" className="bg-amber-700 hover:bg-amber-800">
          {sale ? "Actualizar" : "Agregar"}
        </Button>
      </DialogFooter>
    </form>
  )
}

function OtherIncomeForm({ 
  income, 
  onSubmit, 
  onCancel 
}: { 
  income: OtherIncome | null
  onSubmit: (income: OtherIncome | Omit<OtherIncome, "id">) => void
  onCancel: () => void 
}) {
  const [formData, setFormData] = useState({
    description: income?.description || "",
    amount: income?.amount || 0,
    date: income?.date || new Date().toISOString().split('T')[0],
    category: income?.category || "",
    status: income?.status || "received" as const
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (income) {
      onSubmit({ ...income, ...formData })
    } else {
      onSubmit(formData)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label htmlFor="description">Descripción</Label>
        <Input
          id="description"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          required
        />
      </div>
      <div>
        <Label htmlFor="category">Categoría</Label>
        <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
          <SelectTrigger>
            <SelectValue placeholder="Seleccionar categoría" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Ganado">Ganado</SelectItem>
            <SelectItem value="Servicios">Servicios</SelectItem>
            <SelectItem value="Productos">Productos</SelectItem>
            <SelectItem value="Alquiler">Alquiler</SelectItem>
            <SelectItem value="Otros">Otros</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div>
        <Label htmlFor="amount">Monto (COP)</Label>
        <Input
          id="amount"
          type="number"
          value={formData.amount}
          onChange={(e) => setFormData({ ...formData, amount: Number(e.target.value) })}
          required
        />
      </div>
      <div>
        <Label htmlFor="date">Fecha</Label>
        <Input
          id="date"
          type="date"
          value={formData.date}
          onChange={(e) => setFormData({ ...formData, date: e.target.value })}
          required
        />
      </div>
      <div>
        <Label htmlFor="status">Estado</Label>
        <Select value={formData.status} onValueChange={(value: "received" | "pending") => setFormData({ ...formData, status: value })}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="received">Recibido</SelectItem>
            <SelectItem value="pending">Pendiente</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <DialogFooter>
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancelar
        </Button>
        <Button type="submit" className="bg-amber-700 hover:bg-amber-800">
          {income ? "Actualizar" : "Agregar"}
        </Button>
      </DialogFooter>
    </form>
  )
}
