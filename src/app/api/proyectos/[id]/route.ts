import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { registrarAudit } from '@/lib/audit'

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: 'No autorizado' }, { status: 401 })

  const { id } = await params

  const proyecto = await prisma.proyecto.findUnique({
    where: { id },
    include: {
      acta: true,
      creadoPor: { select: { name: true, username: true } },
      auditLogs: {
        include: { user: { select: { name: true, username: true } } },
        orderBy: { timestamp: 'desc' },
      },
    },
  })

  if (!proyecto) return NextResponse.json({ error: 'No encontrado' }, { status: 404 })
  return NextResponse.json(proyecto)
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: 'No autorizado' }, { status: 401 })

  const { id } = await params
  const body = await req.json()
  const userId = (session.user as { id: string }).id

  const actual = await prisma.proyecto.findUnique({ where: { id } })
  if (!actual) return NextResponse.json({ error: 'No encontrado' }, { status: 404 })

  const allowedFields = ['estado', 'actividad', 'urlRepositorio', 'documentado']
  const updates: Record<string, unknown> = {}
  const audits: Array<{ campo: string; valorAntes: string; valorDespues: string }> = []

  for (const field of allowedFields) {
    if (field in body && body[field] !== undefined) {
      const before = String((actual as Record<string, unknown>)[field] ?? '')
      const after = String(body[field])
      if (before !== after) {
        updates[field] = body[field]
        audits.push({ campo: field, valorAntes: before, valorDespues: after })
      }
    }
  }

  if (Object.keys(updates).length === 0) {
    return NextResponse.json({ message: 'Sin cambios' })
  }

  const proyectoActualizado = await prisma.proyecto.update({
    where: { id },
    data: updates,
    include: {
      acta: true,
      creadoPor: { select: { name: true, username: true } },
    },
  })

  for (const audit of audits) {
    await registrarAudit(id, userId, 'EDITAR', audit)
  }

  return NextResponse.json(proyectoActualizado)
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: 'No autorizado' }, { status: 401 })

  const userRole = (session.user as { role: string }).role
  if (userRole !== 'ADMIN') {
    return NextResponse.json({ error: 'Solo administradores pueden eliminar proyectos' }, { status: 403 })
  }

  const { id } = await params
  const userId = (session.user as { id: string }).id

  const proyecto = await prisma.proyecto.findUnique({ where: { id } })
  if (!proyecto) return NextResponse.json({ error: 'No encontrado' }, { status: 404 })

  await registrarAudit(id, userId, 'ELIMINAR', {
    descripcion: `Proyecto eliminado: ${proyecto.nombreProyecto} (${proyecto.codigoProyecto})`,
  })

  await prisma.proyecto.delete({ where: { id } })

  return NextResponse.json({ message: 'Eliminado' })
}
