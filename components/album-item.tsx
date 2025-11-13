"use client"

import { useState } from "react"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Pencil, Trash2, Save, X, Calendar } from "lucide-react"
import type { AlbumItemType } from "@/components/album-editor"

type AlbumItemProps = {
  item: AlbumItemType
  onUpdate: (updates: Partial<AlbumItemType>) => void
  onDelete: () => void
}

export function AlbumItem({ item, onUpdate, onDelete }: AlbumItemProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editCaption, setEditCaption] = useState(item.caption || "")
  const [editDate, setEditDate] = useState(item.date || "")

  const handleSave = () => {
    onUpdate({ caption: editCaption, date: editDate })
    setIsEditing(false)
  }

  const handleCancel = () => {
    setEditCaption(item.caption || "")
    setEditDate(item.date || "")
    setIsEditing(false)
  }

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-all group">
      <CardContent className="p-0">
        {/* Content Display */}
        {item.type === "photo" && (
          <div className="aspect-square relative overflow-hidden bg-muted">
            <img
              src={item.content || "/placeholder.svg"}
              alt={item.caption || "Foto do álbum"}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>
        )}

        {item.type === "video" && (
          <div className="aspect-video relative overflow-hidden bg-muted">
            <video src={item.content} controls className="w-full h-full object-cover" />
          </div>
        )}

        {item.type === "text" && (
          <div className="p-6 min-h-[200px] bg-gradient-to-br from-accent/10 to-accent/5">
            <p className="text-lg leading-relaxed whitespace-pre-wrap text-foreground">{item.content}</p>
          </div>
        )}
      </CardContent>

      <CardFooter className="flex-col items-stretch gap-3 p-4">
        {/* Caption and Date */}
        {isEditing ? (
          <div className="space-y-2">
            <Textarea
              value={editCaption}
              onChange={(e) => setEditCaption(e.target.value)}
              placeholder="Adicione uma legenda..."
              className="min-h-[80px] resize-none"
            />
            <Input type="date" value={editDate} onChange={(e) => setEditDate(e.target.value)} className="w-full" />
          </div>
        ) : (
          <div className="space-y-2">
            {item.caption && <p className="text-sm text-foreground leading-relaxed">{item.caption}</p>}
            {item.date && (
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Calendar className="w-3 h-3" />
                {new Date(item.date).toLocaleDateString("pt-BR", {
                  day: "2-digit",
                  month: "long",
                  year: "numeric",
                })}
              </div>
            )}
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-2">
          {isEditing ? (
            <>
              <Button onClick={handleSave} size="sm" className="flex-1 gap-2">
                <Save className="w-4 h-4" />
                Salvar
              </Button>
              <Button onClick={handleCancel} size="sm" variant="outline" className="flex-1 gap-2 bg-transparent">
                <X className="w-4 h-4" />
                Cancelar
              </Button>
            </>
          ) : (
            <>
              <Button onClick={() => setIsEditing(true)} size="sm" variant="outline" className="flex-1 gap-2">
                <Pencil className="w-4 h-4" />
                Editar
              </Button>
              <Button onClick={onDelete} size="sm" variant="destructive" className="gap-2">
                <Trash2 className="w-4 h-4" />
              </Button>
            </>
          )}
        </div>
      </CardFooter>
    </Card>
  )
}
