'use client'
import { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import { useSession } from 'next-auth/react'
import { Search, Plus, Eye, Trash2, FileText, RefreshCw } from 'lucide-react'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'
import { Proyecto, EstadoProyecto, TipoProyecto } from '@/types'
import BadgeEstado from './BadgeEstado'
import BadgeTipo from './BadgeTipo'
import ConfirmDialog from '../ui/ConfirmDialog'

export default function ProyectosClient() {
  const { data: session } = useSession()
  const isAdmin = (session?.user as { role?: string })?.role === 'ADMIN'

  const [proyectos, setProyectos] = useState<Proyecto[]>([])
  const [loading, setLoading] = useState(true)
  const [q, setQ] = useState('')
  const [estado, setEstado] = useState('')
  const [tipo, setTipo] = useState('')
  const [deleteId, setDeleteId] = useState<string | null>(null)

  const fetchProyectos = useCallback(async () => {
    setLoading(true)
    const params = new URLSearchParams()
    if (q) params.set('q', q)
    if (estado) params.set('estado', estado)
    if (tipo) params.set('tipo', tipo)
    const res = await fetch(`/api/proyectos?${params}`)
    const data = await res.json()
    setProyectos(data)
    setLoading(false)
  }, [q, estado, tipo])

  useEffect(() => {
    const timeout = setTimeout(fetchProyectos, 300)
    return () => clearTimeout(timeout)
  }, [fetchProyectos])

  async function handleDelete(id: string) {
    const res = await fetch(`/api/proyectos/${id}`, { method: 'DELETE' })
    if (res.ok) {
      setProyectos((prev) => prev.filter((p) => p.id !== id))
    }
    setDeleteId(null)
  }

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Proyectos</h1>
          <p className="text-sm text-gray-500 mt-0.5">
            {proyectos.length} proyecto{proyectos.length !== 1 ? 's' : ''} registrado{proyectos.length !== 1 ? 's' : ''}
          </p>
        </div>
        <Link
          href="/dashboard/proyectos/nuevo"
          className="flex items-center gap-2 bg-[#39A900] hover:bg-[#2d8400] text-white px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors shadow-sm"
        >
          <Plus size={16} />
          Nuevo Proyecto
        </Link>
      </div>

      {/* Filtros */}
      <div className="flex flex-wrap gap-3 mb-6">
        <div className="relative flex-1 min-w-[220px]">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar por nombre, código o talento..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#39A900] focus:border-transparent bg-white"
          />
        </div>

        <select
          value={estado}
          onChange={(e) => setEstado(e.target.value)}
          className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#39A900] text-gray-600"
        >
          <option value="">Todos los estados</option>
          <option value="EN_PLANEACION">En Planeación</option>
          <option value="EN_EJECUCION">En Ejecución</option>
          <option value="FINALIZADO">Finalizado</option>
        </select>

        <select
          value={tipo}
          onChange={(e) => setTipo(e.target.value)}
          className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#39A900] text-gray-600"
        >
          <option value="">Todos los tipos</option>
          <option value="EXTERNO">Externo</option>
          <option value="COMERCIO">Comercio</option>
          <option value="SENA">Sena</option>
          <option value="INTERNO">Interno</option>
        </select>

        <button
          onClick={fetchProyectos}
          className="flex items-center gap-2 border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-500 hover:bg-gray-50 transition-colors bg-white"
          title="Actualizar"
        >
          <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
        </button>
      </div>

      {/* Tabla */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="text-left px-4 py-3 font-semibold text-gray-600 w-12">#</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Código</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Proyecto</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Talento</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Tipo</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Estado</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Doc.</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Creado</th>
                <th className="text-right px-4 py-3 font-semibold text-gray-600">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={9} className="text-center py-12 text-gray-400">
                    <RefreshCw size={20} className="animate-spin mx-auto mb-2" />
                    Cargando proyectos...
                  </td>
                </tr>
              ) : proyectos.length === 0 ? (
                <tr>
                  <td colSpan={9} className="text-center py-12 text-gray-400">
                    <FileText size={32} className="mx-auto mb-3 text-gray-300" />
                    No hay proyectos que mostrar
                  </td>
                </tr>
              ) : (
                proyectos.map((p) => (
                  <tr key={p.id} className="border-b border-gray-100 hover:bg-green-50/40 transition-colors">
                    <td className="px-4 py-3 text-gray-400 font-mono text-xs">{p.proyNum}</td>
                    <td className="px-4 py-3">
                      <span className="font-mono text-xs text-gray-600 bg-gray-100 px-2 py-0.5 rounded">
                        {p.codigoProyecto}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="font-medium text-gray-900">{p.nombreProyecto}</span>
                    </td>
                    <td className="px-4 py-3 text-gray-600">{p.nombreTalento}</td>
                    <td className="px-4 py-3">
                      <BadgeTipo tipo={p.tipo as TipoProyecto} centro={p.nombreCentro} />
                    </td>
                    <td className="px-4 py-3">
                      <BadgeEstado estado={p.estado as EstadoProyecto} />
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-block w-4 h-4 rounded-full border-2 ${
                          p.documentado
                            ? 'bg-[#39A900] border-[#39A900]'
                            : 'bg-white border-gray-300'
                        }`}
                        title={p.documentado ? 'Documentado' : 'Pendiente'}
                      />
                    </td>
                    <td className="px-4 py-3 text-gray-400 text-xs">
                      {format(new Date(p.createdAt), 'dd MMM yyyy', { locale: es })}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2 justify-end">
                        <Link
                          href={`/dashboard/proyectos/${p.id}`}
                          className="p-1.5 text-gray-500 hover:text-[#39A900] hover:bg-green-50 rounded-lg transition-colors"
                          title="Ver proyecto"
                        >
                          <Eye size={15} />
                        </Link>
                        {p.acta && (
                          <Link
                            href={`/acta/${p.id}`}
                            className="p-1.5 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                            title="Ver acta"
                          >
                            <FileText size={15} />
                          </Link>
                        )}
                        {isAdmin && (
                          <button
                            onClick={() => setDeleteId(p.id)}
                            className="p-1.5 text-gray-500 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                            title="Eliminar"
                          >
                            <Trash2 size={15} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {deleteId && (
        <ConfirmDialog
          title="Eliminar proyecto"
          message="¿Estás seguro de que deseas eliminar este proyecto? Esta acción no se puede deshacer."
          onConfirm={() => handleDelete(deleteId)}
          onCancel={() => setDeleteId(null)}
        />
      )}
    </div>
  )
}
