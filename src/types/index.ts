export type Role = 'ADMIN' | 'EXPERTO'
export type EstadoProyecto = 'EN_PLANEACION' | 'EN_EJECUCION' | 'FINALIZADO'
export type TipoProyecto = 'EXTERNO' | 'COMERCIO' | 'SENA' | 'INTERNO'
export type AccionAudit = 'CREAR' | 'EDITAR' | 'ELIMINAR'

export interface User {
  id: string
  username: string
  name: string
  role: Role
  activo: boolean
  createdAt: Date
  updatedAt: Date
}

export interface Acta {
  id: string
  proyectoId: string
  numeroActa: string
  ciudad: string
  departamento: string
  fecha: Date
  horaInicio: string
  horaFin: string
  lugarEnlace: string
  direccion: string
  regional: string
  centro: string
  nombreExperto: string
  codigoIdea: string
  areaConocimiento: string
  sublinea: string
  trl: string
  fabricaProductividad: boolean
  emprendimientoSena: boolean
  discapacidad: boolean
  articuladoCti: boolean
  esInterlocutor: boolean
  objetivoGeneral: string
  objetivosEspecificos: string[]
  alcance: string
  piPersonas: string
  piEmpresas: string
  piGrupos: string
  conclusiones: string
  // Compromisos
  compromisoActividad?: string
  compromisoFecha?: string
  compromisoResponsable?: string
  compromisoFirmaAplica: boolean
  // Asistentes
  talentoDependencia?: string
  talentoAprueba?: string
  expertoDependencia?: string
  expertoAprueba?: string
  createdAt: Date
}

export interface AuditLog {
  id: string
  proyectoId: string
  accion: AccionAudit
  campo?: string
  valorAntes?: string
  valorDespues?: string
  descripcion?: string
  userId: string
  user: { name: string; username: string }
  timestamp: Date
}

export interface Proyecto {
  id: string
  proyNum: number
  codigoProyecto: string
  nombreProyecto: string
  estado: EstadoProyecto
  nombreTalento: string
  numeroTalento: string
  telefonoCelular: string
  tipo: TipoProyecto
  nombreCentro?: string
  actividad?: string
  documentado: boolean
  urlRepositorio?: string
  acta?: Acta
  auditLogs?: AuditLog[]
  creadoPor: { name: string; username: string }
  createdAt: Date
  updatedAt: Date
}

export interface ProyectoFormData {
  codigoProyecto: string
  nombreProyecto: string
  nombreTalento: string
  numeroTalento: string
  telefonoCelular: string
  tipo: TipoProyecto
  nombreCentro?: string
  documentado: boolean
  ciudad: string
  departamento: string
  fecha: string
  horaInicio: string
  horaFin: string
  lugarEnlace: string
  direccion: string
  regional: string
  centro: string
  nombreExperto: string
  codigoIdea: string
  areaConocimiento: string
  sublinea: string
  trl: string
  fabricaProductividad: boolean
  emprendimientoSena: boolean
  discapacidad: boolean
  articuladoCti: boolean
  esInterlocutor: boolean
  objetivoGeneral: string
  objetivosEspecificos: string[]
  alcance: string
  piPersonas: string
  piEmpresas: string
  piGrupos: string
  conclusiones: string
  // Compromisos
  compromisoActividad: string
  compromisoFecha: string
  compromisoResponsable: string
  compromisoFirmaAplica: boolean
  // Asistentes
  talentoDependencia: string
  talentoAprueba: string
  expertoDependencia: string
  expertoAprueba: string
}
