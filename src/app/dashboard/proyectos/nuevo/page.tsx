import ProyectoForm from '@/components/proyectos/ProyectoForm'

export default function NuevoProyectoPage() {
  return (
    <div className="p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Nuevo Proyecto</h1>
        <p className="text-sm text-gray-500 mt-0.5">Complete el formulario para registrar el acta de inicio</p>
      </div>
      <ProyectoForm />
    </div>
  )
}
