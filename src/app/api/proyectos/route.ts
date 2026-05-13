import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { registrarAudit } from '@/lib/audit'
import { format } from 'date-fns'

export async function GET(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: 'No autorizado' }, { status: 401 })

  const { searchParams } = new URL(req.url)
  const q = searchParams.get('q') || ''
  const estado = searchParams.get('estado') || ''
  const tipo = searchParams.get('tipo') || ''

  const proyectos = await prisma.proyecto.findMany({
    where: {
      AND: [
        q
          ? {
              OR: [
                { nombreProyecto: { contains: q, mode: 'insensitive' } },
                { codigoProyecto: { contains: q, mode: 'insensitive' } },
                { nombreTalento: { contains: q, mode: 'insensitive' } },
              ],
            }
          : {},
        estado ? { estado: estado as never } : {},
        tipo ? { tipo: tipo as never } : {},
      ],
    },
    include: {
      creadoPor: { select: { name: true, username: true } },
      acta: { select: { numeroActa: true, fecha: true } },
    },
    orderBy: { proyNum: 'asc' },
  })

  return NextResponse.json(proyectos)
}

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: 'No autorizado' }, { status: 401 })

  const body = await req.json()
  const userId = (session.user as { id: string }).id

  // Derive numero acta from codigoProyecto and fecha
  const suffix = body.codigoProyecto.split('-').pop() || body.codigoProyecto
  const fechaActa = new Date(body.fecha)
  const numeroActa = `${suffix}-${format(fechaActa, 'yyyy-MM-dd')}`

  try {
    const proyecto = await prisma.proyecto.create({
      data: {
        codigoProyecto: body.codigoProyecto,
        nombreProyecto: body.nombreProyecto,
        nombreTalento: body.nombreTalento,
        numeroTalento: body.numeroTalento,
        telefonoCelular: body.telefonoCelular,
        tipo: body.tipo,
        nombreCentro: body.tipo === 'INTERNO' ? body.nombreCentro : null,
        documentado: body.documentado ?? false,
        creadoPorId: userId,
        acta: {
          create: {
            numeroActa,
            ciudad: body.ciudad,
            departamento: body.departamento,
            fecha: fechaActa,
            horaInicio: body.horaInicio,
            horaFin: body.horaFin,
            lugarEnlace: body.lugarEnlace,
            direccion: body.direccion,
            regional: body.regional,
            centro: body.centro,
            nombreExperto: body.nombreExperto,
            codigoIdea: body.codigoIdea,
            areaConocimiento: body.areaConocimiento,
            sublinea: body.sublinea,
            trl: body.trl,
            fabricaProductividad: body.fabricaProductividad ?? false,
            emprendimientoSena: body.emprendimientoSena ?? false,
            discapacidad: body.discapacidad ?? false,
            articuladoCti: body.articuladoCti ?? false,
            esInterlocutor: body.esInterlocutor ?? true,
            objetivoGeneral: body.objetivoGeneral,
            objetivosEspecificos: body.objetivosEspecificos,
            alcance: body.alcance,
            piPersonas: body.piPersonas,
            piEmpresas:
              body.piEmpresas ||
              'No se encontraron personas dueñas de la propiedad intelectual.',
            piGrupos:
              body.piGrupos ||
              'No se encontraron personas dueñas de la propiedad intelectual.',
            conclusiones:
              body.conclusiones ||
              'Se fijan alcance y objetivos entre el talento y experto participantes de la reunión.',
            compromisoActividad: body.compromisoActividad || null,
            compromisoFecha: body.compromisoFecha || null,
            compromisoResponsable: body.compromisoResponsable || null,
            compromisoFirmaAplica: body.compromisoFirmaAplica ?? false,
            talentoDependencia: body.talentoDependencia || null,
            talentoAprueba: body.talentoAprueba || null,
            expertoDependencia: body.expertoDependencia || null,
            expertoAprueba: body.expertoAprueba || null,
          },
        },
      },
      include: { acta: true },
    })

    await registrarAudit(proyecto.id, userId, 'CREAR', {
      descripcion: `Proyecto creado: ${proyecto.nombreProyecto} (${proyecto.codigoProyecto})`,
    })

    return NextResponse.json(proyecto, { status: 201 })
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Error desconocido'
    if (msg.includes('Unique constraint')) {
      return NextResponse.json(
        { error: 'El código de proyecto ya existe' },
        { status: 409 }
      )
    }
    return NextResponse.json({ error: msg }, { status: 500 })
  }
}
