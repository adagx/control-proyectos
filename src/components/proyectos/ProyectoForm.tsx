'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Plus, Trash2, ChevronRight, ChevronLeft, CheckCircle2 } from 'lucide-react'
import { ProyectoFormData } from '@/types'

const STEPS = [
  { id: 1, title: 'Información del Proyecto' },
  { id: 2, title: 'Datos de la Reunión' },
  { id: 3, title: 'Objetivos y Alcance' },
  { id: 4, title: 'Propiedad Intelectual' },
  { id: 5, title: 'Compromisos y Asistentes' },
]

const DEFAULT_VALUES: ProyectoFormData = {
  codigoProyecto: '',
  nombreProyecto: '',
  nombreTalento: '',
  numeroTalento: '',
  telefonoCelular: '',
  tipo: 'EXTERNO',
  nombreCentro: '',
  documentado: false,
  ciudad: 'Barranquilla',
  departamento: 'Atlántico',
  fecha: new Date().toISOString().split('T')[0],
  horaInicio: '08:00',
  horaFin: '10:00',
  lugarEnlace: 'Tecnoparque Atlantico - Cra 54 No. 68-80 Nodo TIC Barrio El Prado',
  direccion: 'Dirección de formación profesional',
  regional: 'ATLANTICO',
  centro: 'Centro Nacional Colombo Alemán',
  nombreExperto: '',
  codigoIdea: '',
  areaConocimiento: 'Ingeniería Y Tecnología',
  sublinea: 'Ingeniería de software',
  trl: 'TRL 6',
  fabricaProductividad: false,
  emprendimientoSena: false,
  discapacidad: false,
  articuladoCti: false,
  esInterlocutor: true,
  objetivoGeneral: '',
  objetivosEspecificos: [''],
  alcance: '',
  piPersonas: '',
  piEmpresas: 'No se encontraron personas dueñas de la propiedad intelectual.',
  piGrupos: 'No se encontraron personas dueñas de la propiedad intelectual.',
  conclusiones: 'Se fijan alcance y objetivos entre el talento y experto participantes de la reunión.',
  compromisoActividad: '',
  compromisoFecha: '',
  compromisoResponsable: '',
  compromisoFirmaAplica: false,
  talentoDependencia: '',
  talentoAprueba: '',
  expertoDependencia: '',
  expertoAprueba: '',
}

function InputField({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {children}
    </div>
  )
}

const inputClass = 'w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#39A900] focus:border-transparent transition bg-white'
const selectClass = 'w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#39A900] focus:border-transparent transition bg-white'
const textareaClass = 'w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#39A900] focus:border-transparent transition bg-white resize-none'

function Checkbox({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex items-center gap-2 cursor-pointer">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="w-4 h-4 accent-[#39A900] cursor-pointer" />
      <span className="text-sm text-gray-700">{label}</span>
    </label>
  )
}

export default function ProyectoForm() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [form, setForm] = useState<ProyectoFormData>(DEFAULT_VALUES)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  function set(field: keyof ProyectoFormData, value: unknown) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  function addObjetivo() { set('objetivosEspecificos', [...form.objetivosEspecificos, '']) }
  function removeObjetivo(i: number) { set('objetivosEspecificos', form.objetivosEspecificos.filter((_, idx) => idx !== i)) }
  function updateObjetivo(i: number, val: string) {
    const updated = [...form.objetivosEspecificos]
    updated[i] = val
    set('objetivosEspecificos', updated)
  }

  async function handleSubmit() {
    setLoading(true)
    setError('')
    const res = await fetch('/api/proyectos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })
    if (res.ok) {
      const data = await res.json()
      router.push(`/dashboard/proyectos/${data.id}`)
    } else {
      const data = await res.json()
      setError(data.error || 'Error al crear el proyecto')
      setLoading(false)
    }
  }

  return (
    <div className="max-w-3xl">
      {/* Steps indicator */}
      <div className="flex items-center gap-0 mb-8">
        {STEPS.map((s, i) => (
          <div key={s.id} className="flex items-center gap-0 flex-1">
            <div className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${
                step > s.id ? 'bg-[#39A900] text-white' : step === s.id ? 'bg-[#39A900] text-white ring-4 ring-green-100' : 'bg-gray-100 text-gray-400'
              }`}>
                {step > s.id ? <CheckCircle2 size={16} /> : s.id}
              </div>
              <span className={`text-xs font-medium hidden sm:block ${step >= s.id ? 'text-gray-800' : 'text-gray-400'}`}>
                {s.title}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div className={`flex-1 h-0.5 mx-2 ${step > s.id ? 'bg-[#39A900]' : 'bg-gray-200'}`} />
            )}
          </div>
        ))}
      </div>

      {/* Step content */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">

        {/* PASO 1 */}
        {step === 1 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <InputField label="Código de Proyecto" required>
              <input type="text" value={form.codigoProyecto} onChange={(e) => set('codigoProyecto', e.target.value)} placeholder="P2025-184699-17738" className={inputClass} />
            </InputField>
            <InputField label="Nombre del Proyecto" required>
              <input type="text" value={form.nombreProyecto} onChange={(e) => set('nombreProyecto', e.target.value)} placeholder="ej: VolleyCenter" className={inputClass} />
            </InputField>
            <InputField label="Nombre del Talento" required>
              <input type="text" value={form.nombreTalento} onChange={(e) => set('nombreTalento', e.target.value)} className={inputClass} />
            </InputField>
            <InputField label="Número de Identificación" required>
              <input type="text" value={form.numeroTalento} onChange={(e) => set('numeroTalento', e.target.value)} className={inputClass} />
            </InputField>
            <InputField label="Teléfono / Celular" required>
              <input type="text" value={form.telefonoCelular} onChange={(e) => set('telefonoCelular', e.target.value)} className={inputClass} />
            </InputField>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Tipo <span className="text-red-500">*</span></label>
              <select value={form.tipo} onChange={(e) => set('tipo', e.target.value)} className={selectClass}>
                <option value="EXTERNO">Externo</option>
                <option value="COMERCIO">Comercio</option>
                <option value="SENA">Sena</option>
                <option value="INTERNO">Interno</option>
              </select>
            </div>
            {form.tipo === 'INTERNO' && (
              <div className="col-span-2">
                <InputField label="Nombre del Centro" required>
                  <input type="text" value={form.nombreCentro || ''} onChange={(e) => set('nombreCentro', e.target.value)} placeholder="ej: Centro Nacional Colombo Alemán" className={inputClass} />
                </InputField>
              </div>
            )}
            <div className="col-span-2">
              <Checkbox label="Documentación lista (Documentado)" checked={form.documentado} onChange={(v) => set('documentado', v)} />
            </div>
          </div>
        )}

        {/* PASO 2 */}
        {step === 2 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <InputField label="Ciudad" required>
              <input type="text" value={form.ciudad} onChange={(e) => set('ciudad', e.target.value)} className={inputClass} />
            </InputField>
            <InputField label="Departamento" required>
              <input type="text" value={form.departamento} onChange={(e) => set('departamento', e.target.value)} className={inputClass} />
            </InputField>
            <InputField label="Fecha" required>
              <input type="date" value={form.fecha} onChange={(e) => set('fecha', e.target.value)} className={inputClass} />
            </InputField>
            <div className="grid grid-cols-2 gap-3">
              <InputField label="Hora Inicio" required>
                <input type="time" value={form.horaInicio} onChange={(e) => set('horaInicio', e.target.value)} className={inputClass} />
              </InputField>
              <InputField label="Hora Fin" required>
                <input type="time" value={form.horaFin} onChange={(e) => set('horaFin', e.target.value)} className={inputClass} />
              </InputField>
            </div>
            <div className="col-span-2">
              <InputField label="Lugar y/o Enlace" required>
                <input type="text" value={form.lugarEnlace} onChange={(e) => set('lugarEnlace', e.target.value)} className={inputClass} />
              </InputField>
            </div>
            <InputField label="Dirección" required>
              <input type="text" value={form.direccion} onChange={(e) => set('direccion', e.target.value)} className={inputClass} />
            </InputField>
            <InputField label="Regional" required>
              <input type="text" value={form.regional} onChange={(e) => set('regional', e.target.value)} className={inputClass} />
            </InputField>
            <div className="col-span-2">
              <InputField label="Centro" required>
                <input type="text" value={form.centro} onChange={(e) => set('centro', e.target.value)} className={inputClass} />
              </InputField>
            </div>
            <div className="col-span-2">
              <InputField label="Nombre del Experto / Asesor" required>
                <input type="text" value={form.nombreExperto} onChange={(e) => set('nombreExperto', e.target.value)} placeholder="ej: Santiago Campbell Duran" className={inputClass} />
              </InputField>
            </div>
            <InputField label="Código de la Idea" required>
              <input type="text" value={form.codigoIdea} onChange={(e) => set('codigoIdea', e.target.value)} placeholder="I2025-XXXXXXX-XXXXX" className={inputClass} />
            </InputField>
            <InputField label="Área de Conocimiento" required>
              <input type="text" value={form.areaConocimiento} onChange={(e) => set('areaConocimiento', e.target.value)} className={inputClass} />
            </InputField>
            <InputField label="Sublínea" required>
              <input type="text" value={form.sublinea} onChange={(e) => set('sublinea', e.target.value)} className={inputClass} />
            </InputField>
            <InputField label="TRL" required>
              <select value={form.trl} onChange={(e) => set('trl', e.target.value)} className={selectClass}>
                {[1,2,3,4,5,6,7,8,9].map((n) => (<option key={n} value={`TRL ${n}`}>TRL {n}</option>))}
              </select>
            </InputField>
            <div className="col-span-2 grid grid-cols-2 gap-4">
              <Checkbox label="¿Recibido a través de fábrica de productividad?" checked={form.fabricaProductividad} onChange={(v) => set('fabricaProductividad', v)} />
              <Checkbox label="¿Recibido a través del área de emprendimiento SENA?" checked={form.emprendimientoSena} onChange={(v) => set('emprendimientoSena', v)} />
              <Checkbox label="¿Dirigido a personas en condición de discapacidad?" checked={form.discapacidad} onChange={(v) => set('discapacidad', v)} />
              <Checkbox label="¿Articulado con CT+i?" checked={form.articuladoCti} onChange={(v) => set('articuladoCti', v)} />
              <Checkbox label="¿El talento es interlocutor?" checked={form.esInterlocutor} onChange={(v) => set('esInterlocutor', v)} />
            </div>
          </div>
        )}

        {/* PASO 3 */}
        {step === 3 && (
          <div className="flex flex-col gap-5">
            <InputField label="Objetivo General" required>
              <textarea rows={4} value={form.objetivoGeneral} onChange={(e) => set('objetivoGeneral', e.target.value)} className={textareaClass} placeholder="Describe el objetivo general del proyecto..." />
            </InputField>
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-medium text-gray-700">Objetivos Específicos <span className="text-red-500">*</span></label>
                <button type="button" onClick={addObjetivo} className="flex items-center gap-1 text-xs text-[#39A900] hover:text-[#2d8400] font-medium">
                  <Plus size={13} /> Agregar objetivo
                </button>
              </div>
              <div className="flex flex-col gap-3">
                {form.objetivosEspecificos.map((obj, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#39A900] text-white text-xs flex items-center justify-center font-bold flex-shrink-0 mt-2">{i + 1}</span>
                    <textarea rows={2} value={obj} onChange={(e) => updateObjetivo(i, e.target.value)} className={`${textareaClass} flex-1`} placeholder={`Objetivo específico ${i + 1}`} />
                    {form.objetivosEspecificos.length > 1 && (
                      <button type="button" onClick={() => removeObjetivo(i)} className="mt-2 text-gray-400 hover:text-red-500 transition-colors"><Trash2 size={14} /></button>
                    )}
                  </div>
                ))}
              </div>
            </div>
            <InputField label="Alcance del Proyecto" required>
              <textarea rows={5} value={form.alcance} onChange={(e) => set('alcance', e.target.value)} className={textareaClass} placeholder="Describe el alcance del proyecto..." />
            </InputField>
          </div>
        )}

        {/* PASO 4 */}
        {step === 4 && (
          <div className="flex flex-col gap-5">
            <InputField label="Personas / Talentos (Propiedad Intelectual)" required>
              <textarea rows={2} value={form.piPersonas} onChange={(e) => set('piPersonas', e.target.value)} className={textareaClass} placeholder="Nombre(s) de los titulares de la PI" />
            </InputField>
            <InputField label="Empresas (Propiedad Intelectual)">
              <textarea rows={2} value={form.piEmpresas} onChange={(e) => set('piEmpresas', e.target.value)} className={textareaClass} />
            </InputField>
            <InputField label="Grupos de Investigación (Propiedad Intelectual)">
              <textarea rows={2} value={form.piGrupos} onChange={(e) => set('piGrupos', e.target.value)} className={textareaClass} />
            </InputField>
            <InputField label="Conclusiones">
              <textarea rows={3} value={form.conclusiones} onChange={(e) => set('conclusiones', e.target.value)} className={textareaClass} />
            </InputField>
          </div>
        )}

        {/* PASO 5 */}
        {step === 5 && (
          <div className="flex flex-col gap-6">
            {/* Compromisos */}
            <div>
              <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wide mb-3 pb-2 border-b border-gray-100">
                Establecimiento y Aceptación de Compromisos
              </h3>
              <p className="text-xs text-gray-400 mb-4">Deja los campos vacíos para que aparezca "NO APLICA" en el acta.</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="col-span-2">
                  <InputField label="Actividad / Decisión">
                    <input type="text" value={form.compromisoActividad} onChange={(e) => set('compromisoActividad', e.target.value)} placeholder="Dejar vacío = NO APLICA" className={inputClass} />
                  </InputField>
                </div>
                <InputField label="Fecha del Compromiso">
                  <input type="date" value={form.compromisoFecha} onChange={(e) => set('compromisoFecha', e.target.value)} className={inputClass} />
                </InputField>
                <InputField label="Responsable">
                  <input type="text" value={form.compromisoResponsable} onChange={(e) => set('compromisoResponsable', e.target.value)} placeholder="Dejar vacío = NO APLICA" className={inputClass} />
                </InputField>
                <div className="col-span-2">
                  <Checkbox
                    label="¿Se requiere firma? (si está marcado, se dejará espacio en blanco para firmar; si no, aparecerá NO APLICA)"
                    checked={form.compromisoFirmaAplica}
                    onChange={(v) => set('compromisoFirmaAplica', v)}
                  />
                </div>
              </div>
            </div>

            {/* Asistentes */}
            <div>
              <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wide mb-3 pb-2 border-b border-gray-100">
                Asistentes y Aprobación de Decisiones
              </h3>
              <p className="text-xs text-gray-400 mb-4">La columna de firma siempre queda en blanco para firmar físicamente después de imprimir.</p>

              <div className="flex flex-col gap-4">
                {/* Talento */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-xs font-semibold text-gray-600 mb-3">
                    Talento: <span className="text-gray-800 font-bold">{form.nombreTalento || '(nombre del talento)'}</span>
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    <InputField label="Dependencia / Empresa">
                      <input type="text" value={form.talentoDependencia} onChange={(e) => set('talentoDependencia', e.target.value)} className={inputClass} />
                    </InputField>
                    <InputField label="Aprueba">
                      <select value={form.talentoAprueba} onChange={(e) => set('talentoAprueba', e.target.value)} className={selectClass}>
                        <option value="">— Sin definir —</option>
                        <option value="SI">SI</option>
                        <option value="NO">NO</option>
                      </select>
                    </InputField>
                  </div>
                </div>

                {/* Experto */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-xs font-semibold text-gray-600 mb-3">
                    Experto: <span className="text-gray-800 font-bold">{form.nombreExperto || '(nombre del experto)'}</span>
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    <InputField label="Dependencia / Empresa">
                      <input type="text" value={form.expertoDependencia} onChange={(e) => set('expertoDependencia', e.target.value)} className={inputClass} />
                    </InputField>
                    <InputField label="Aprueba">
                      <select value={form.expertoAprueba} onChange={(e) => set('expertoAprueba', e.target.value)} className={selectClass}>
                        <option value="">— Sin definir —</option>
                        <option value="SI">SI</option>
                        <option value="NO">NO</option>
                      </select>
                    </InputField>
                  </div>
                </div>
              </div>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 rounded-lg px-4 py-3 text-sm">{error}</div>
            )}
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between mt-6">
        <button type="button" onClick={() => setStep((s) => s - 1)} disabled={step === 1}
          className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-lg transition-colors disabled:opacity-40 disabled:cursor-not-allowed">
          <ChevronLeft size={16} /> Anterior
        </button>
        {step < STEPS.length ? (
          <button type="button" onClick={() => setStep((s) => s + 1)}
            className="flex items-center gap-2 bg-[#39A900] hover:bg-[#2d8400] text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors">
            Siguiente <ChevronRight size={16} />
          </button>
        ) : (
          <button type="button" onClick={handleSubmit} disabled={loading}
            className="flex items-center gap-2 bg-[#39A900] hover:bg-[#2d8400] text-white px-6 py-2.5 rounded-lg text-sm font-semibold transition-colors disabled:opacity-60">
            {loading ? 'Guardando...' : 'Crear Proyecto'} <CheckCircle2 size={16} />
          </button>
        )}
      </div>
    </div>
  )
}
