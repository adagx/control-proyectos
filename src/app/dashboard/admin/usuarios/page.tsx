import UsuariosAdmin from '@/components/admin/UsuariosAdmin'

export default function UsuariosPage() {
  return (
    <div className="p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Gestión de Usuarios</h1>
        <p className="text-sm text-gray-500 mt-0.5">Administra los expertos y administradores del sistema</p>
      </div>
      <UsuariosAdmin />
    </div>
  )
}
