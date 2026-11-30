"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { atualizarMensagemEstagioAction } from "@/actions/estagios.actions";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export function EstagioMensagemDialog({
  clienteId,
  estagioId,
  estagioNome,
  mensagemAtual,
  catalogoAtivoAtual,
  open,
  onOpenChange,
}: {
  clienteId: string;
  estagioId: string;
  estagioNome: string;
  mensagemAtual: string | null;
  catalogoAtivoAtual: boolean;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const router = useRouter();
  const [mensagem, setMensagem] = useState(mensagemAtual ?? "");
  const [catalogoAtivo, setCatalogoAtivo] = useState(catalogoAtivoAtual);
  const [salvando, setSalvando] = useState(false);

  useEffect(() => {
    if (open) {
      setMensagem(mensagemAtual ?? "");
      setCatalogoAtivo(catalogoAtivoAtual);
    }
  }, [open, mensagemAtual, catalogoAtivoAtual]);

  async function salvar() {
    setSalvando(true);
    try {
      await atualizarMensagemEstagioAction({
        clienteId,
        estagioId,
        mensagemWhatsapp: mensagem,
        mostrarCatalogoInstagram: catalogoAtivo,
      });
      router.refresh();
      onOpenChange(false);
    } finally {
      setSalvando(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Mensagem de WhatsApp — {estagioNome}</DialogTitle>
        </DialogHeader>
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="mensagem-whatsapp">
              Mensagem que abre no WhatsApp quando o lead está nesse estágio
            </Label>
            <Textarea
              id="mensagem-whatsapp"
              rows={4}
              placeholder="Ex: Oi {nome}, tudo bem? Passando pra saber se ainda tem interesse..."
              value={mensagem}
              onChange={(e) => setMensagem(e.target.value)}
            />
            <p className="text-xs text-muted-foreground">
              Use <code className="rounded bg-muted px-1 py-0.5">{"{nome}"}</code> pro primeiro nome do lead
              {catalogoAtivo && (
                <>
                  {" "}e <code className="rounded bg-muted px-1 py-0.5">{"{video}"}</code> pro link do vídeo
                  escolhido (se você não usar <code className="rounded bg-muted px-1 py-0.5">{"{video}"}</code>,
                  o link entra sozinho no fim da mensagem).
                </>
              )}
            </p>
          </div>
          <label className="flex items-center gap-2 text-sm">
            <Checkbox checked={catalogoAtivo} onCheckedChange={(v) => setCatalogoAtivo(v === true)} />
            Mostrar catálogo de vídeos do Instagram nos leads desse estágio
          </label>
          <Button onClick={salvar} disabled={salvando} className="self-end">
            {salvando ? "Salvando..." : "Salvar"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
