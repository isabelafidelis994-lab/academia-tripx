"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Plus, Heart } from "lucide-react"
import { AlbumItem } from "@/components/album-item"
import { AddItemDialog } from "@/components/add-item-dialog"

export type AlbumItemType = {
  id: string
  type: "photo" | "video" | "text"
  content: string
  caption?: string
  date?: string
}

export function AlbumEditor() {
  const [items, setItems] = useState<AlbumItemType[]>([])
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const addItem = (item: Omit<AlbumItemType, "id">) => {
    const newItem = {
      ...item,
      id: Date.now().toString(),
    }
    setItems([...items, newItem])
  }

  const updateItem = (id: string, updates: Partial<AlbumItemType>) => {
    setItems(items.map((item) => (item.id === id ? { ...item, ...updates } : item)))
  }

  const deleteItem = (id: string) => {
    setItems(items.filter((item) => item.id !== id))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-accent/5 to-background">
      <div className="container mx-auto px-4 py-8 md:py-12">
        {/* Header */}
        <div className="text-center mb-12 space-y-4">
          <div className="flex items-center justify-center gap-3">
            <Heart className="w-8 h-8 text-primary fill-primary animate-pulse" />
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-foreground text-balance">
              Nosso Álbum de Memórias
            </h1>
            <Heart className="w-8 h-8 text-primary fill-primary animate-pulse" />
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Cada momento juntos é uma história que merece ser guardada para sempre
          </p>
        </div>

        {/* Add Button */}
        <div className="flex justify-center mb-8">
          <Button
            onClick={() => setIsDialogOpen(true)}
            size="lg"
            className="gap-2 shadow-lg hover:shadow-xl transition-all"
          >
            <Plus className="w-5 h-5" />
            Adicionar Memória
          </Button>
        </div>

        {/* Album Grid */}
        {items.length === 0 ? (
          <Card className="p-12 text-center border-dashed border-2">
            <div className="space-y-4">
              <Heart className="w-16 h-16 mx-auto text-muted-foreground/50" />
              <h3 className="text-xl font-semibold text-muted-foreground">Seu álbum está vazio</h3>
              <p className="text-muted-foreground">Comece adicionando fotos, vídeos ou textos especiais</p>
            </div>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item) => (
              <AlbumItem
                key={item.id}
                item={item}
                onUpdate={(updates) => updateItem(item.id, updates)}
                onDelete={() => deleteItem(item.id)}
              />
            ))}
          </div>
        )}

        {/* Add Item Dialog */}
        <AddItemDialog open={isDialogOpen} onOpenChange={setIsDialogOpen} onAdd={addItem} />
      </div>
    </div>
  )
}
