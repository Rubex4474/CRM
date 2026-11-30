"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireAcessoCliente } from "@/lib/auth";

const criarVideoSchema = z.object({
  clienteId: z.string().min(1),
  titulo: z.string().min(1, "Dê um título curto pro vídeo."),
  url: z.string().url("Cole um link válido."),
});

export async function criarVideoInstagramAction(formData: FormData) {
  const parsed = criarVideoSchema.parse({
    clienteId: formData.get("clienteId"),
    titulo: formData.get("titulo"),
    url: formData.get("url"),
  });

  await requireAcessoCliente(parsed.clienteId);

  await prisma.videoInstagram.create({
    data: { clienteId: parsed.clienteId, titulo: parsed.titulo, url: parsed.url },
  });

  revalidatePath(`/admin/clientes/${parsed.clienteId}`);
  revalidatePath(`/workspace/${parsed.clienteId}`);
}

export async function excluirVideoInstagramAction(input: { clienteId: string; videoId: string }) {
  await requireAcessoCliente(input.clienteId);
  await prisma.videoInstagram.delete({ where: { id: input.videoId } });
  revalidatePath(`/admin/clientes/${input.clienteId}`);
  revalidatePath(`/workspace/${input.clienteId}`);
}
