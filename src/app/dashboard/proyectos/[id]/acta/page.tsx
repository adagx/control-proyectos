import { redirect } from 'next/navigation'

export default async function ActaPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  redirect(`/acta/${id}`)
}
