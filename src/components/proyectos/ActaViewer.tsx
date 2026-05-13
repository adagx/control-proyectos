'use client'
import { useState, useEffect, use } from 'react'
import { Printer, ArrowLeft } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { Proyecto } from '@/types'
import ActaDocument from './ActaDocument'

interface Props {
  params: Promise<{ id: string }>
}

export default function ActaViewer({ params }: Props) {
  const { id } = use(params)
  const router = useRouter()
  const [proyecto, setProyecto] = useState<Proyecto | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`/api/proyectos/${id}`)
      .then((r) => r.json())
      .then((data) => {
        setProyecto(data)
        setLoading(false)
      })
  }, [id])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="animate-spin w-8 h-8 border-2 border-[#39A900] border-t-transparent rounded-full" />
      </div>
    )
  }

  if (!proyecto?.acta) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 text-gray-500">
        Acta no encontrada
      </div>
    )
  }

  return (
    <div className="acta-page min-h-screen bg-gray-200">
      {/* Controles flotantes — se ocultan al imprimir */}
      <div className="acta-controls">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-1.5 text-gray-600 hover:text-gray-900 text-sm transition-colors"
        >
          <ArrowLeft size={15} />
          Volver
        </button>
        <button
          onClick={() => window.print()}
          className="flex items-center gap-1.5 bg-[#39A900] hover:bg-[#2d8400] text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors shadow"
        >
          <Printer size={15} />
          Imprimir / PDF
        </button>
      </div>

      {/* Documento */}
      <div className="acta-wrapper py-14 px-4">
        <ActaDocument proyecto={proyecto} />
      </div>
    </div>
  )
}
