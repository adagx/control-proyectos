import { EstadoProyecto } from '@/types'

const config: Record<EstadoProyecto, { label: string; className: string }> = {
  EN_PLANEACION: { label: 'En Planeación', className: 'bg-yellow-100 text-yellow-700 border-yellow-200' },
  EN_EJECUCION: { label: 'En Ejecución', className: 'bg-green-100 text-green-700 border-green-200' },
  FINALIZADO: { label: 'Finalizado', className: 'bg-gray-100 text-gray-600 border-gray-200' },
}

export default function BadgeEstado({ estado }: { estado: EstadoProyecto }) {
  const { label, className } = config[estado] ?? config.EN_PLANEACION
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${className}`}>
      {label}
    </span>
  )
}
