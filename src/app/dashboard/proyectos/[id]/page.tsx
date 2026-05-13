import ProyectoDetalle from '@/components/proyectos/ProyectoDetalle'

export default function ProyectoPage({ params }: { params: Promise<{ id: string }> }) {
  return <ProyectoDetalle params={params} />
}
