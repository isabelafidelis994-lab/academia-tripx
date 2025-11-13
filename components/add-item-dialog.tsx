"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ImageIcon, VideoIcon, TypeIcon } from "lucide-react"
import type { AlbumItemType } from "@/components/album-editor"

type AddItemDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  onAdd: (item: Omit<AlbumItemType, "id">) => void
}

export function AddItemDialog({ open, onOpenChange, onAdd }: AddItemDialogProps) {
  const [photoUrl, setPhotoUrl] = useState("")
  const [videoUrl, setVideoUrl] = useState("")
  const [textContent, setTextContent] = useState("")
  const [caption, setCaption] = useState("")
  const [date, setDate] = useState("")

  const handleAddPhoto = () => {
    if (!photoUrl) return
    onAdd({
      type: "photo",
      content: photoUrl,
      caption,
      date,
    })
    resetForm()
    onOpenChange(false)
  }

  const handleAddVideo = () => {
    if (!videoUrl) return
    onAdd({
      type: "video",
      content: videoUrl,
      caption,
      date,
    })
    resetForm()
    onOpenChange(false)
  }

  const handleAddText = () => {
    if (!textContent) return
    onAdd({
      type: "text",
      content: textContent,
      caption,
      date,
    })
    resetForm()
    onOpenChange(false)
  }

  const resetForm = () => {
    setPhotoUrl("")
    setVideoUrl("")
    setTextContent("")
    setCaption("")
    setDate("")
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl">Adicionar Nova Memória</DialogTitle>
          <DialogDescription>Escolha o tipo de conteúdo que deseja adicionar ao álbum</DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="photo" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="photo" className="gap-2">
              <ImageIcon className="w-4 h-4" />
              Foto
            </TabsTrigger>
            <TabsTrigger value="video" className="gap-2">
              <VideoIcon className="w-4 h-4" />
              Vídeo
            </TabsTrigger>
            <TabsTrigger value="text" className="gap-2">
              <TypeIcon className="w-4 h-4" />
              Texto
            </TabsTrigger>
          </TabsList>

          {/* Photo Tab */}
          <TabsContent value="photo" className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="photo-url">URL da Foto</Label>
              <Input
                id="photo-url"
                placeholder="https://exemplo.com/foto.jpg ou /caminho/local.jpg"
                value={photoUrl}
                onChange={(e) => setPhotoUrl(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="photo-caption">Legenda</Label>
              <Textarea
                id="photo-caption"
                placeholder="Descreva este momento especial..."
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                className="min-h-[80px]"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="photo-date">Data</Label>
              <Input id="photo-date" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
            </div>
            <Button onClick={handleAddPhoto} className="w-full" disabled={!photoUrl}>
              Adicionar Foto
            </Button>
          </TabsContent>

          {/* Video Tab */}
          <TabsContent value="video" className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="video-url">URL do Vídeo</Label>
              <Input
                id="video-url"
                placeholder="https://exemplo.com/video.mp4 ou /caminho/local.mp4"
                value={videoUrl}
                onChange={(e) => setVideoUrl(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="video-caption">Legenda</Label>
              <Textarea
                id="video-caption"
                placeholder="Descreva este momento especial..."
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                className="min-h-[80px]"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="video-date">Data</Label>
              <Input id="video-date" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
            </div>
            <Button onClick={handleAddVideo} className="w-full" disabled={!videoUrl}>
              Adicionar Vídeo
            </Button>
          </TabsContent>

          {/* Text Tab */}
          <TabsContent value="text" className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="text-content">Seu Texto</Label>
              <Textarea
                id="text-content"
                placeholder="Escreva uma mensagem, poema, ou pensamento especial..."
                value={textContent}
                onChange={(e) => setTextContent(e.target.value)}
                className="min-h-[150px]"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="text-caption">Título (opcional)</Label>
              <Input
                id="text-caption"
                placeholder="Dê um título para este texto..."
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="text-date">Data</Label>
              <Input id="text-date" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
            </div>
            <Button onClick={handleAddText} className="w-full" disabled={!textContent}>
              Adicionar Texto
            </Button>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  )
}
