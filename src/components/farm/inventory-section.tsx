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
import { Plus, Edit, Trash2, Package, MilkIcon as Cow } from 'lucide-react'

interface GeneralItem {
  id: string
  name: string
  category: string
  quantity: number
  unit: string
  value: number
  condition: "excellent" | "good" | "fair" | "poor"
}

interface CattleItem {
  id: string
  tag: string
  breed: string
  age: number
  weight: number
  gender: "male" | "female"
  status: "healthy" | "sick" | "pregnant" | "sold"
  value: number
}

interface InventorySectionProps {
  farmId: string
}

export function InventorySection({ farmId }: InventorySectionProps) {
  const [generalItems, setGeneralItems] = useState<GeneralItem[]>([
    { id: "1", name: "Tractor John Deere", category: "Maquinaria", quantity: 1, unit: "unidad", value: 45000000, condition: "good" },
    { id: "2", name: "Ordeñadora automática", category: "Equipos", quantity: 2, unit: "unidad", value: 8500000, condition: "excellent" },
    { id: "3", name: "Alimento concentrado", category: "Insumos", quantity: 500, unit: "kg", value: 850000, condition: "excellent" },
  ])

  const [cattle, setCattle] = useState<CattleItem[]>([
    { id: "1", tag: "COL-001", breed: "Holstein", age: 4, weight: 550, gender: "female", status: "healthy", value: 3500000 },
    { id: "2", tag: "COL-002", breed: "Brahman", age: 3, weight: 480, gender: "female", status: "pregnant", value: 4200000 },
    { id: "3", tag: "COL-003", breed: "Angus", age: 2, weight: 420, gender: "male", status: "healthy", value: 3800000 },
  ])

  const [isGeneralDialogOpen, setIsGeneralDialogOpen] = useState(false)
  const [isCattleDialogOpen, setIsCattleDialogOpen] = useState(false)
  const [editingGeneral, setEditingGeneral] = useState<GeneralItem | null>(null)
  const [editingCattle, setEditingCattle] = useState<CattleItem | null>(null)

  const totalGeneralValue = generalItems.reduce((sum, item) => sum + item.value, 0)
  const totalCattleValue = cattle.reduce((sum, item) => sum + item.value, 0)
  const healthyCattle = cattle.filter(c => c.status === "healthy").length
  const pregnantCattle = cattle.filter(c => c.status === "pregnant").length

  const handleAddGeneral = (newItem: Omit<GeneralItem, "id">) => {
    const id = Date.now().toString()
    setGeneralItems([...generalItems, { ...newItem, id }])
    setIsGeneralDialogOpen(false)
  }

  const handleEditGeneral = (updatedItem: GeneralItem) => {
    setGeneralItems(generalItems.map(item => item.id === updatedItem.id ? updatedItem : item))
    setEditingGeneral(null)
    setIsGeneralDialogOpen(false)
  }

  const handleDeleteGeneral = (id: string) => {
    setGeneralItems(generalItems.filter(item => item.id !== id))
  }

  const handleAddCattle = (newCattle: Omit<CattleItem, "id">) => {
    const id = Date.now().toString()
    setCattle([...cattle, { ...newCattle, id }])
    setIsCattleDialogOpen(false)
  }

  const handleEditCattle = (updatedCattle: CattleItem) => {
    setCattle(cattle.map(c => c.id === updatedCattle.id ? updatedCattle : c))
    setEditingCattle(null)
    setIsCattleDialogOpen(false)
  }

  const handleDeleteCattle = (id: string) => {
    setCattle(cattle.filter(c => c.id !== id))
  }

  const getConditionColor = (condition: string) => {
    switch (condition) {
      case "excellent": return "bg-green-500"
      case "good": return "bg-blue-500"
      case "fair": return "bg-yellow-500"
      case "poor": return "bg-red-500"
      default: return "bg-gray-500"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "healthy": return "bg-green-500"
      case "pregnant": return "bg-blue-500"
      case "sick": return "bg-red-500"
      case "sold": return "bg-gray-500"
      default: return "bg-gray-500"
    }
  }

  const getConditionText = (condition: string) => {
    switch (condition) {
      case "excellent": return "Excelente"
      case "good": return "Bueno"
      case "fair": return "Regular"
      case "poor": return "Malo"
      default: return condition
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case "healthy": return "Saludable"
      case "pregnant": return "Preñada"
      case "sick": return "Enferma"
      case "sold": return "Vendida"
      default: return status
    }
  }

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-amber-50 to-amber-100 border-amber-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-amber-800">Bienes Generales</CardTitle>
            <Package className="h-4 w-4 text-amber-700" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-amber-900">
              ${(totalGeneralValue / 1000000).toFixed(1)}M
            </div>
            <p className="text-xs text-amber-700">{generalItems.length} elementos</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-orange-800">Valor Ganado</CardTitle>
            <Cow className="h-4 w-4 text-orange-700" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-900">
              ${(totalCattleValue / 1000000).toFixed(1)}M
            </div>
            <p className="text-xs text-orange-700">{cattle.length} cabezas</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-red-50 to-red-100 border-red-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-red-800">Ganado Saludable</CardTitle>
            <Cow className="h-4 w-4 text-red-700" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-900">{healthyCattle}</div>
            <p className="text-xs text-red-700">Cabezas saludables</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 border-yellow-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-yellow-800">Ganado Preñado</CardTitle>
            <Cow className="h-4 w-4 text-yellow-700" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-900">{pregnantCattle}</div>
            <p className="text-xs text-yellow-700">Cabezas preñadas</p>
          </CardContent>
        </Card>
      </div>

      {/* General Items Section */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-amber-900">Bienes Generales</CardTitle>
              <CardDescription>Maquinaria, equipos e insumos de la finca</CardDescription>
            </div>
            <Dialog open={isGeneralDialogOpen} onOpenChange={setIsGeneralDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-amber-700 hover:bg-amber-800">
                  <Plus className="h-4 w-4 mr-2" />
                  Agregar Bien
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>{editingGeneral ? "Editar" : "Agregar"} Bien General</DialogTitle>
                </DialogHeader>
                <GeneralItemForm
                  item={editingGeneral}
                  onSubmit={editingGeneral ? handleEditGeneral : handleAddGeneral}
                  onCancel={() => {
                    setEditingGeneral(null)
                    setIsGeneralDialogOpen(false)
                  }}
                />
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {generalItems.map((item) => (
              <div key={item.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-4">
                  <div>
                    <h4 className="font-medium text-amber-900">{item.name}</h4>
                    <p className="text-sm text-amber-700">{item.category}</p>
                    <p className="text-xs text-gray-500">
                      {item.quantity} {item.unit}
                    </p>
                  </div>
                  <Badge className={`${getConditionColor(item.condition)} text-white`}>
                    {getConditionText(item.condition)}
                  </Badge>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="font-medium text-amber-900">
                      ${item.value.toLocaleString()}
                    </p>
                    <p className="text-sm text-amber-700">COP</p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        setEditingGeneral(item)
                        setIsGeneralDialogOpen(true)
                      }}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleDeleteGeneral(item.id)}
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

      {/* Cattle Section */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-amber-900">Ganado</CardTitle>
              <CardDescription>Inventario de ganado por raza y características</CardDescription>
            </div>
            <Dialog open={isCattleDialogOpen} onOpenChange={setIsCattleDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-amber-700 hover:bg-amber-800">
                  <Plus className="h-4 w-4 mr-2" />
                  Agregar Ganado
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>{editingCattle ? "Editar" : "Agregar"} Ganado</DialogTitle>
                </DialogHeader>
                <CattleForm
                  cattle={editingCattle}
                  onSubmit={editingCattle ? handleEditCattle : handleAddCattle}
                  onCancel={() => {
                    setEditingCattle(null)
                    setIsCattleDialogOpen(false)
                  }}
                />
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {cattle.map((animal) => (
              <div key={animal.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-4">
                  <div>
                    <h4 className="font-medium text-green-800">{animal.tag}</h4>
                    <p className="text-sm text-green-600">{animal.breed} - {animal.gender === "male" ? "Macho" : "Hembra"}</p>
                    <p className="text-xs text-gray-500">
                      {animal.age} años - {animal.weight}kg
                    </p>
                  </div>
                  <Badge className={`${getStatusColor(animal.status)} text-white`}>
                    {getStatusText(animal.status)}
                  </Badge>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="font-medium text-green-800">
                      ${animal.value.toLocaleString()}
                    </p>
                    <p className="text-sm text-green-600">COP</p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        setEditingCattle(animal)
                        setIsCattleDialogOpen(true)
                      }}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleDeleteCattle(animal.id)}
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

function GeneralItemForm({ 
  item, 
  onSubmit, 
  onCancel 
}: { 
  item: GeneralItem | null
  onSubmit: (item: GeneralItem | Omit<GeneralItem, "id">) => void
  onCancel: () => void 
}) {
  const [formData, setFormData] = useState({
    name: item?.name || "",
    category: item?.category || "",
    quantity: item?.quantity || 0,
    unit: item?.unit || "",
    value: item?.value || 0,
    condition: item?.condition || "excellent" as const
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (item) {
      onSubmit({ ...item, ...formData })
    } else {
      onSubmit(formData)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label htmlFor="name">Nombre</Label>
        <Input
          id="name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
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
            <SelectItem value="Maquinaria">Maquinaria</SelectItem>
            <SelectItem value="Equipos">Equipos</SelectItem>
            <SelectItem value="Insumos">Insumos</SelectItem>
            <SelectItem value="Herramientas">Herramientas</SelectItem>
            <SelectItem value="Infraestructura">Infraestructura</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="quantity">Cantidad</Label>
          <Input
            id="quantity"
            type="number"
            value={formData.quantity}
            onChange={(e) => setFormData({ ...formData, quantity: Number(e.target.value) })}
            required
          />
        </div>
        <div>
          <Label htmlFor="unit">Unidad</Label>
          <Input
            id="unit"
            value={formData.unit}
            onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
            placeholder="kg, unidad, litros..."
            required
          />
        </div>
      </div>
      <div>
        <Label htmlFor="value">Valor (COP)</Label>
        <Input
          id="value"
          type="number"
          value={formData.value}
          onChange={(e) => setFormData({ ...formData, value: Number(e.target.value) })}
          required
        />
      </div>
      <div>
        <Label htmlFor="condition">Condición</Label>
        <Select value={formData.condition} onValueChange={(value: "excellent" | "good" | "fair" | "poor") => setFormData({ ...formData, condition: value })}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="excellent">Excelente</SelectItem>
            <SelectItem value="good">Bueno</SelectItem>
            <SelectItem value="fair">Regular</SelectItem>
            <SelectItem value="poor">Malo</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <DialogFooter>
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancelar
        </Button>
        <Button type="submit" className="bg-amber-700 hover:bg-amber-800">
          {item ? "Actualizar" : "Agregar"}
        </Button>
      </DialogFooter>
    </form>
  )
}

function CattleForm({ 
  cattle, 
  onSubmit, 
  onCancel 
}: { 
  cattle: CattleItem | null
  onSubmit: (cattle: CattleItem | Omit<CattleItem, "id">) => void
  onCancel: () => void 
}) {
  const [formData, setFormData] = useState({
    tag: cattle?.tag || "",
    breed: cattle?.breed || "",
    age: cattle?.age || 0,
    weight: cattle?.weight || 0,
    gender: cattle?.gender || "female" as const,
    status: cattle?.status || "healthy" as const,
    value: cattle?.value || 0
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (cattle) {
      onSubmit({ ...cattle, ...formData })
    } else {
      onSubmit(formData)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label htmlFor="tag">Identificación</Label>
        <Input
          id="tag"
          value={formData.tag}
          onChange={(e) => setFormData({ ...formData, tag: e.target.value })}
          placeholder="COL-001"
          required
        />
      </div>
      <div>
        <Label htmlFor="breed">Raza</Label>
        <Select value={formData.breed} onValueChange={(value) => setFormData({ ...formData, breed: value })}>
          <SelectTrigger>
            <SelectValue placeholder="Seleccionar raza" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Holstein">Holstein</SelectItem>
            <SelectItem value="Brahman">Brahman</SelectItem>
            <SelectItem value="Angus">Angus</SelectItem>
            <SelectItem value="Simmental">Simmental</SelectItem>
            <SelectItem value="Charolais">Charolais</SelectItem>
            <SelectItem value="Cebú">Cebú</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="age">Edad (años)</Label>
          <Input
            id="age"
            type="number"
            value={formData.age}
            onChange={(e) => setFormData({ ...formData, age: Number(e.target.value) })}
            required
          />
        </div>
        <div>
          <Label htmlFor="weight">Peso (kg)</Label>
          <Input
            id="weight"
            type="number"
            value={formData.weight}
            onChange={(e) => setFormData({ ...formData, weight: Number(e.target.value) })}
            required
          />
        </div>
      </div>
      <div>
        <Label htmlFor="gender">Género</Label>
        <Select value={formData.gender} onValueChange={(value: "male" | "female") => setFormData({ ...formData, gender: value })}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="female">Hembra</SelectItem>
            <SelectItem value="male">Macho</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div>
        <Label htmlFor="status">Estado</Label>
        <Select value={formData.status} onValueChange={(value: "healthy" | "sick" | "pregnant" | "sold") => setFormData({ ...formData, status: value })}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="healthy">Saludable</SelectItem>
            <SelectItem value="pregnant">Preñada</SelectItem>
            <SelectItem value="sick">Enferma</SelectItem>
            <SelectItem value="sold">Vendida</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div>
        <Label htmlFor="value">Valor (COP)</Label>
        <Input
          id="value"
          type="number"
          value={formData.value}
          onChange={(e) => setFormData({ ...formData, value: Number(e.target.value) })}
          required
        />
      </div>
      <DialogFooter>
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancelar
        </Button>
        <Button type="submit" className="bg-amber-700 hover:bg-amber-800">
          {cattle ? "Actualizar" : "Agregar"}
        </Button>
      </DialogFooter>
    </form>
  )
}
