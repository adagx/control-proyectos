'use client'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useSession, signOut } from 'next-auth/react'
import {
  LayoutDashboard,
  PlusCircle,
  Users,
  LogOut,
  FolderOpen,
} from 'lucide-react'

const navItems = [
  { href: '/dashboard', label: 'Proyectos', icon: LayoutDashboard },
  { href: '/dashboard/proyectos/nuevo', label: 'Nuevo Proyecto', icon: PlusCircle },
]

const adminItems = [
  { href: '/dashboard/admin/usuarios', label: 'Usuarios', icon: Users },
]

export default function Sidebar() {
  const pathname = usePathname()
  const { data: session } = useSession()
  const isAdmin = (session?.user as { role?: string })?.role === 'ADMIN'

  function isActive(href: string) {
    if (href === '/dashboard') return pathname === '/dashboard'
    return pathname.startsWith(href)
  }

  return (
    <aside className="w-64 min-h-screen bg-white border-r border-gray-200 flex flex-col shadow-sm">
      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-5 border-b border-gray-100">
        <div className="bg-[#39A900] rounded-lg p-2">
          <Image src="/logo-sena.png" alt="SENA" width={28} height={28} className="brightness-0 invert" />
        </div>
        <div>
          <p className="text-xs font-bold text-[#39A900] leading-tight">TECNOPARQUE</p>
          <p className="text-[11px] text-gray-500 leading-tight">Control de Proyectos</p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 flex flex-col gap-1">
        <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider px-3 mb-2">
          Gestión
        </p>
        {navItems.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
              isActive(href)
                ? 'bg-[#39A900] text-white'
                : 'text-gray-600 hover:bg-green-50 hover:text-[#39A900]'
            }`}
          >
            <Icon size={17} />
            {label}
          </Link>
        ))}

        {isAdmin && (
          <>
            <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider px-3 mb-2 mt-4">
              Administración
            </p>
            {adminItems.map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive(href)
                    ? 'bg-[#39A900] text-white'
                    : 'text-gray-600 hover:bg-green-50 hover:text-[#39A900]'
                }`}
              >
                <Icon size={17} />
                {label}
              </Link>
            ))}
          </>
        )}
      </nav>

      {/* User info */}
      <div className="border-t border-gray-100 px-4 py-4">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-8 h-8 rounded-full bg-[#39A900] flex items-center justify-center">
            <FolderOpen size={14} className="text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-gray-800 truncate">{session?.user?.name}</p>
            <p className="text-[10px] text-gray-400 truncate">
              {isAdmin ? 'Administrador' : 'Experto'}
            </p>
          </div>
        </div>
        <button
          onClick={() => signOut({ callbackUrl: '/login' })}
          className="w-full flex items-center gap-2 px-3 py-2 text-xs text-gray-500 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
        >
          <LogOut size={14} />
          Cerrar sesión
        </button>
      </div>
    </aside>
  )
}
