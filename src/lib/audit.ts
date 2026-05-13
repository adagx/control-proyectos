import { prisma } from './prisma'
import { AccionAudit } from '@prisma/client'

export async function registrarAudit(
  proyectoId: string,
  userId: string,
  accion: AccionAudit,
  opciones?: {
    campo?: string
    valorAntes?: string
    valorDespues?: string
    descripcion?: string
  }
) {
  await prisma.auditLog.create({
    data: {
      proyectoId,
      userId,
      accion,
      campo: opciones?.campo,
      valorAntes: opciones?.valorAntes,
      valorDespues: opciones?.valorDespues,
      descripcion: opciones?.descripcion,
    },
  })
}
