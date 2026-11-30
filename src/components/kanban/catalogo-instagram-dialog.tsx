"use client";

import { useRef, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
import type { VideoInstagram } from "@prisma/client";
import { criarVideoInstagramAction, excluirVideoInstagramAction } from "@/actions/videos-instagram.actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export function CatalogoInstagramDialog({
  clienteId,
  videos,
  open,
  onOpenChange,
}: {
  clienteId: string;
  videos: VideoInstagram[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const router = useRouter();
  const [, startTransition] = useTransition();
  const formRef = useRef<HTMLFormElement>(null);

  function adicionar(formData: FormData) {
    startTransition(async () => {
      await criarVideoInstagramAction(formData);
      formRef.current?.reset();
      router.refresh();
    });
  }

  function excluir(videoId: string) {
    startTransition(async () => {
      await excluirVideoInstagramAction({ clienteId, videoId });
      router.refresh();
    });
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Vídeos do Instagram</DialogTitle>
        </DialogHeader>
        <div className="flex flex-col gap-4">
          <p className="text-sm text-muted-foreground">
            Cole aqui os links dos Reels/posts que vocês mais usam pra nutrir os leads. Eles aparecem no
            catálogo do painel do lead, nas etapas que mostram o botão do Instagram.
          </p>

          <form ref={formRef} action={adicionar} className="flex flex-col gap-2">
            <input type="hidden" name="clienteId" value={clienteId} />
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="video-titulo">Título</Label>
              <Input id="video-titulo" name="titulo" placeholder="Ex: Depoimento cliente X" required />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="video-url">Link do vídeo</Label>
              <Input id="video-url" name="url" type="url" placeholder="https://www.instagram.com/reel/..." required />
            </div>
            <Button type="submit" className="self-end">
              Adicionar
            </Button>
          </form>

          {videos.length === 0 ? (
            <p className="text-sm text-muted-foreground">Nenhum vídeo cadastrado ainda.</p>
          ) : (
            <ul className="flex max-h-64 flex-col gap-2 overflow-y-auto">
              {videos.map((video) => (
                <li
                  key={video.id}
                  className="flex items-center justify-between gap-2 rounded-lg border border-border p-2.5"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">{video.titulo}</p>
                    <a
                      href={video.url}
                      target="_blank"
                      rel="noreferrer"
                      className="block truncate text-xs text-muted-foreground hover:text-primary"
                    >
                      {video.url}
                    </a>
                  </div>
                  <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0" onClick={() => excluir(video.id)}>
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
