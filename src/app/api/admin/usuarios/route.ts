import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import bcrypt from 'bcryptjs'

function isAdmin(session: Awaited<ReturnType<typeof getServerSession>>) {
  if (!session) return false
  return (session as { user?: { role?: string } }).user?.role === 'ADMIN'
}

export async function GET() {
  const session = await getServerSession(authOptions)
  if (!isAdmin(session))
    return NextResponse.json({ error: 'No autorizado' }, { status: 403 })

  const users = await prisma.user.findMany({
    select: { id: true, username: true, name: true, role: true, activo: true, createdAt: true },
    orderBy: { createdAt: 'asc' },
  })
  return NextResponse.json(users)
}

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!isAdmin(session))
    return NextResponse.json({ error: 'No autorizado' }, { status: 403 })

  const body = await req.json()
  const { username, name, password, role } = body

  if (!username || !name || !password) {
    return NextResponse.json({ error: 'Campos requeridos: usuario, nombre, contraseña' }, { status: 400 })
  }

  const hashed = await bcrypt.hash(password, 10)

  try {
    const user = await prisma.user.create({
      data: { username, name, password: hashed, role: role || 'EXPERTO' },
      select: { id: true, username: true, name: true, role: true, activo: true, createdAt: true },
    })
    return NextResponse.json(user, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'El nombre de usuario ya existe' }, { status: 409 })
  }
}

export async function PATCH(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!isAdmin(session))
    return NextResponse.json({ error: 'No autorizado' }, { status: 403 })

  const body = await req.json()
  const { id, activo, role, name, password } = body

  const updateData: Record<string, unknown> = {}
  if (activo !== undefined) updateData.activo = activo
  if (role) updateData.role = role
  if (name) updateData.name = name
  if (password) updateData.password = await bcrypt.hash(password, 10)

  const user = await prisma.user.update({
    where: { id },
    data: updateData,
    select: { id: true, username: true, name: true, role: true, activo: true, createdAt: true },
  })
  return NextResponse.json(user)
}
