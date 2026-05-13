'use client'
import { useState, useEffect, use } from 'react'
import Link from 'next/link'
import { useSession } from 'next-auth/react'
import { ArrowLeft, FileText, ExternalLink, Save, Clock, User } from 'lucide-react'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'
import { Proyecto } from '@/types'
import BadgeEstado from './BadgeEstado'
import BadgeTipo from './BadgeTipo'

interface Props {
  params: Promise<{ id: string }>
}

const ESTADOS = [
  { value: 'EN_PLANEACION', label: 'En Planeación' },
  { value: 'EN_EJECUCION', label: 'En Ejecución' },
  { value: 'FINALIZADO', label: 'Finalizado' },
]

function InfoRow({ label, value }: { label: string; value?: string | React.ReactNode }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-4 py-3 border-b border-gray-100 last:border-0">
      <span className="sm:w-48 text-xs font-semibold text-gray-500 uppercase tracking-wide flex-shrink-0">{label}</span>
      <span className="text-sm text-gray-800 flex-1">{value || '—'}</span>
    </div>
  )
}

export default function ProyectoDetalle({ params }: Props) {
  const { id } = use(params)
  const { data: session } = useSession()
  const isAdmin = (session?.user as { role?: string })?.role === 'ADMIN'

  const [proyecto, setProyecto] = useState<Proyecto | null>(null)
  const [loading, setLoading] = useState(true)

  const [estado, setEstado] = useState('')
  const [actividad, setActividad] = useState('')
  const [urlRepositorio, setUrlRepositorio] = useState('')
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    fetch(`/api/proyectos/${id}`)
      .then((r) => r.json())
      .then((data) => {
        setProyecto(data)
        setEstado(data.estado)
        setActividad(data.actividad || '')
        setUrlRepositorio(data.urlRepositorio || '')
        setLoading(false)
      })
  }, [id])

  async function handleSave() {
    setSaving(true)
    const res = await fetch(`/api/proyectos/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ estado, actividad, urlRepositorio }),
    })
    if (res.ok) {
      const updated = await res.json()
      setProyecto(updated)
      setSaved(true)
      setTimeout(() => setSaved(false), 2000)
    }
    setSaving(false)
  }

  if (loading) {
    return (
      <div className="p-8 flex items-center justify-center text-gray-400">
        <div className="animate-spin w-6 h-6 border-2 border-[#39A900] border-t-transparent rounded-full" />
      </div>
    )
  }

  if (!proyecto) {
    return (
      <div className="p-8 text-center text-gray-500">
        Proyecto no encontrado.{' '}
        <Link href="/dashboard" className="text-[#39A900] underline">
          Volver
        </Link>
      </div>
    )
  }

  return (
    <div className="p-8 max-w-5xl">
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard"
            className="p-2 text-gray-500 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft size={18} />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{proyecto.nombreProyecto}</h1>
            <p className="text-sm text-gray-500 font-mono mt-0.5">{proyecto.codigoProyecto}</p>
          </div>
        </div>
        {proyecto.acta && (
          <Link
            href={`/acta/${id}`}
            className="flex items-center gap-2 bg-[#39A900] hover:bg-[#2d8400] text-white px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors shadow-sm"
          >
            <FileText size={15} />
            Ver / Descargar Acta
          </Link>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main info */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          {/* Info general */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
            <h2 className="text-sm font-bold text-gray-700 uppercase tracking-wide mb-3">
              Información del Proyecto
            </h2>
            <InfoRow label="Código" value={<span className="font-mono">{proyecto.codigoProyecto}</span>} />
            <InfoRow label="Talento" value={proyecto.nombreTalento} />
            <InfoRow label="No. Identificación" value={proyecto.numeroTalento} />
            <InfoRow label="Teléfono" value={proyecto.telefonoCelular} />
            <InfoRow
              label="Tipo"
              value={<BadgeTipo tipo={proyecto.tipo} centro={proyecto.nombreCentro} />}
            />
            <InfoRow
              label="Estado actual"
              value={<BadgeEstado estado={proyecto.estado} />}
            />
            <InfoRow
              label="Documentado"
              value={proyecto.documentado ? 'Listo' : 'Pendiente'}
            />
            <InfoRow
              label="Creado por"
              value={proyecto.creadoPor?.name}
            />
            <InfoRow
              label="Fecha creación"
              value={format(new Date(proyecto.createdAt), "dd 'de' MMMM yyyy, HH:mm", { locale: es })}
            />
            {proyecto.urlRepositorio && (
              <InfoRow
                label="Repositorio"
                value={
                  <a
                    href={proyecto.urlRepositorio}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#39A900] hover:underline flex items-center gap-1"
                  >
                    {proyecto.urlRepositorio} <ExternalLink size={12} />
                  </a>
                }
              />
            )}
          </div>

          {/* Acta summary */}
          {proyecto.acta && (
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
              <h2 className="text-sm font-bold text-gray-700 uppercase tracking-wide mb-3">
                Acta de Inicio
              </h2>
              <InfoRow label="Número de Acta" value={proyecto.acta.numeroActa} />
              <InfoRow
                label="Fecha"
                value={format(new Date(proyecto.acta.fecha), "dd 'de' MMMM yyyy", { locale: es })}
              />
              <InfoRow label="Ciudad" value={`${proyecto.acta.ciudad} (${proyecto.acta.departamento})`} />
              <InfoRow label="Experto" value={proyecto.acta.nombreExperto} />
              <InfoRow label="TRL" value={proyecto.acta.trl} />
              <InfoRow label="Área de Conocimiento" value={proyecto.acta.areaConocimiento} />
              <InfoRow label="Sublínea" value={proyecto.acta.sublinea} />
            </div>
          )}
        </div>

        {/* Sidebar editable */}
        <div className="flex flex-col gap-6">
          {/* Edit panel */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
            <h2 className="text-sm font-bold text-gray-700 uppercase tracking-wide mb-4">
              Seguimiento
            </h2>

            <div className="flex flex-col gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5">Estado</label>
                <select
                  value={estado}
                  onChange={(e) => setEstado(e.target.value)}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#39A900] bg-white"
                >
                  {ESTADOS.map((e) => (
                    <option key={e.value} value={e.value}>
                      {e.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                  URL del Repositorio
                </label>
                <input
                  type="url"
                  value={urlRepositorio}
                  onChange={(e) => setUrlRepositorio(e.target.value)}
                  placeholder="https://drive.google.com/..."
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#39A900]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                  Actividad / Seguimiento
                </label>
                <textarea
                  rows={4}
                  value={actividad}
                  onChange={(e) => setActividad(e.target.value)}
                  placeholder="Registra el estado actual y próximos pasos..."
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#39A900] resize-none"
                />
              </div>

              <button
                onClick={handleSave}
                disabled={saving}
                className="flex items-center justify-center gap-2 w-full bg-[#39A900] hover:bg-[#2d8400] text-white py-2.5 rounded-lg text-sm font-semibold transition-colors disabled:opacity-60"
              >
                <Save size={14} />
                {saved ? '¡Guardado!' : saving ? 'Guardando...' : 'Guardar cambios'}
              </button>
            </div>
          </div>

          {/* Trazabilidad */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
            <h2 className="text-sm font-bold text-gray-700 uppercase tracking-wide mb-3">
              Trazabilidad
            </h2>
            <div className="flex flex-col gap-3 max-h-64 overflow-y-auto">
              {(proyecto.auditLogs || []).length === 0 ? (
                <p className="text-xs text-gray-400 text-center py-4">Sin registros</p>
              ) : (
                (proyecto.auditLogs || []).map((log) => (
                  <div key={log.id} className="flex items-start gap-2 text-xs">
                    <div className="flex-shrink-0 mt-0.5">
                      {log.accion === 'CREAR' && (
                        <span className="inline-block w-2 h-2 rounded-full bg-green-500" />
                      )}
                      {log.accion === 'EDITAR' && (
                        <span className="inline-block w-2 h-2 rounded-full bg-blue-500" />
                      )}
                      {log.accion === 'ELIMINAR' && (
                        <span className="inline-block w-2 h-2 rounded-full bg-red-500" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-1 text-gray-500">
                        <Clock size={10} />
                        {format(new Date(log.timestamp), "dd MMM yyyy HH:mm", { locale: es })}
                        <User size={10} className="ml-1" />
                        {log.user?.name}
                      </div>
                      <p className="text-gray-700 mt-0.5">
                        {log.accion === 'EDITAR' && log.campo
                          ? `${log.campo}: "${log.valorAntes}" → "${log.valorDespues}"`
                          : log.descripcion || log.accion}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
