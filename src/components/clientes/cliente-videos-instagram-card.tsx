"use client";

import { useRef, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Instagram, Trash2 } from "lucide-react";
import { toast } from "sonner";
import type { VideoInstagram } from "@prisma/client";
import { criarVideoInstagramAction, excluirVideoInstagramAction } from "@/actions/videos-instagram.actions";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function ClienteVideosInstagramCard({
  clienteId,
  videos,
}: {
  clienteId: string;
  videos: VideoInstagram[];
}) {
  const router = useRouter();
  const [, startTransition] = useTransition();
  const formRef = useRef<HTMLFormElement>(null);

  function adicionar(formData: FormData) {
    const titulo = formData.get("titulo")?.toString().trim();
    const url = formData.get("url")?.toString().trim();
    if (!titulo || !url) {
      toast.error("Preencha o título e o link do vídeo.");
      return;
    }
    startTransition(async () => {
      try {
        await criarVideoInstagramAction(formData);
        formRef.current?.reset();
        router.refresh();
      } catch {
        toast.error("Não foi possível adicionar — confira se o link é uma URL válida.");
      }
    });
  }

  function excluir(videoId: string) {
    startTransition(async () => {
      await excluirVideoInstagramAction({ clienteId, videoId });
      router.refresh();
    });
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Instagram className="h-4 w-4 text-primary" />
          Vídeos do Instagram
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4 pt-0">
        <p className="text-sm text-muted-foreground">
          Cadastre links de Reels/posts pra aparecerem no catálogo do painel do lead, nas etapas marcadas
          pra mostrar esse botão.
        </p>

        <form ref={formRef} action={adicionar} noValidate className="flex flex-col gap-2 sm:flex-row sm:items-end">
          <input type="hidden" name="clienteId" value={clienteId} />
          <div className="flex-1">
            <Input name="titulo" placeholder="Título (ex: Depoimento cliente X)" />
          </div>
          <div className="flex-1">
            <Input name="url" type="url" placeholder="Link do Reel/post" />
          </div>
          <Button type="submit">Adicionar</Button>
        </form>

        {videos.length === 0 ? (
          <p className="text-sm text-muted-foreground">Nenhum vídeo cadastrado ainda.</p>
        ) : (
          <ul className="flex min-w-0 flex-col gap-2">
            {videos.map((video) => (
              <li
                key={video.id}
                className="flex min-w-0 items-center justify-between gap-2 rounded-lg border border-border p-2.5"
              >
                <div className="min-w-0 flex-1">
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
      </CardContent>
    </Card>
  );
}
