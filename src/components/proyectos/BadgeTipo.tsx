import { TipoProyecto } from '@/types'

const config: Record<TipoProyecto, { label: string; className: string }> = {
  EXTERNO: { label: 'Externo', className: 'bg-blue-100 text-blue-700 border-blue-200' },
  COMERCIO: { label: 'Comercio', className: 'bg-purple-100 text-purple-700 border-purple-200' },
  SENA: { label: 'Sena', className: 'bg-green-100 text-green-700 border-green-200' },
  INTERNO: { label: 'Interno', className: 'bg-orange-100 text-orange-700 border-orange-200' },
}

export default function BadgeTipo({
  tipo,
  centro,
}: {
  tipo: TipoProyecto
  centro?: string | null
}) {
  const { label, className } = config[tipo] ?? config.EXTERNO
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${className}`}>
      {tipo === 'INTERNO' && centro ? `Interno - ${centro}` : label}
    </span>
  )
}
