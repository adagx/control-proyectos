import ActaViewer from '@/components/proyectos/ActaViewer'

export default function ActaPage({ params }: { params: Promise<{ id: string }> }) {
  return <ActaViewer params={params} />
}
