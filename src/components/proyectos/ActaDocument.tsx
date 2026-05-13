import { Proyecto } from '@/types'
import { format } from 'date-fns'
import Image from 'next/image'

interface Props {
  proyecto: Proyecto
}

function bool(val: boolean) {
  return val ? 'Si' : 'No'
}

export default function ActaDocument({ proyecto }: Props) {
  const acta = proyecto.acta!

  const fechaFormateada = format(new Date(acta.fecha), 'yyyy-MM-dd')

  const cellStyle: React.CSSProperties = {
    border: '1px solid #000',
    padding: '4px 7px',
    fontSize: '10px',
    verticalAlign: 'top',
  }

  const headerCell: React.CSSProperties = {
    ...cellStyle,
    fontWeight: 'bold',
    backgroundColor: '#f0f0f0',
  }

  const sectionHeader: React.CSSProperties = {
    border: '1px solid #000',
    padding: '5px 7px',
    fontSize: '10.5px',
    fontWeight: 'bold',
    textAlign: 'center',
    backgroundColor: '#d9d9d9',
  }

  const tableStyle: React.CSSProperties = {
    width: '100%',
    borderCollapse: 'collapse',
    fontSize: '10px',
    fontFamily: 'Arial, sans-serif',
  }

  return (
    <div
      className="acta-container"
      style={{
        maxWidth: '210mm',
        margin: '0 auto',
        background: 'white',
        boxShadow: '0 4px 32px rgba(0,0,0,0.18)',
        fontFamily: 'Arial, sans-serif',
        fontSize: '10px',
      }}
    >
      {/* ============ PÁGINA 1 ============ */}
      <div
        style={{
          padding: '15mm 15mm 10mm 15mm',
          minHeight: '277mm',
          pageBreakAfter: 'always',
        }}
      >
        {/* Logo SENA */}
        <div style={{ textAlign: 'center', marginBottom: '10px' }}>
          <Image
            src="/logo-sena.png"
            alt="SENA"
            width={70}
            height={70}
            style={{ display: 'inline-block' }}
          />
        </div>

        {/* Tabla principal */}
        <table style={tableStyle}>
          <tbody>
            {/* ACTA NO */}
            <tr>
              <td
                colSpan={5}
                style={{ ...sectionHeader, fontSize: '12px', backgroundColor: 'white' }}
              >
                ACTA NO. {acta.numeroActa}
              </td>
            </tr>

            {/* NOMBRE DEL COMITÉ */}
            <tr>
              <td colSpan={5} style={cellStyle}>
                <strong>NOMBRE DEL COMITÉ O DE LA REUNIÓN:</strong>{' '}
                Acta de inicio del proyecto {proyecto.codigoProyecto} - {proyecto.nombreProyecto}
              </td>
            </tr>

            {/* CIUDAD/FECHA | HORA INICIO | HORA FIN */}
            <tr>
              <td style={{ ...headerCell, width: '18%' }}>CIUDAD Y FECHA:</td>
              <td style={{ ...cellStyle, width: '35%' }}>
                {acta.ciudad} ({acta.departamento}) - {fechaFormateada}
              </td>
              <td style={{ ...headerCell, width: '12%' }}>HORA INICIO:</td>
              <td style={{ ...cellStyle, width: '10%' }}>{acta.horaInicio}</td>
              <td style={{ ...headerCell, width: '10%' }}>HORA FIN:</td>
            </tr>
            <tr>
              <td colSpan={2} style={{ border: '0' }}></td>
              <td colSpan={3} style={{ ...cellStyle }}>{acta.horaFin}</td>
            </tr>

            {/* LUGAR | DIRECCIÓN */}
            <tr>
              <td style={headerCell}>LUGAR Y/O ENLACE:</td>
              <td style={cellStyle}>{acta.lugarEnlace}</td>
              <td colSpan={3} style={cellStyle}>
                <strong>DIRECCIÓN / REGIONAL / CENTRO:</strong>
                <br />
                {acta.direccion} / {acta.regional} /{' '}
                {acta.centro}
              </td>
            </tr>

            {/* AGENDA */}
            <tr>
              <td colSpan={5} style={cellStyle}>
                <strong>AGENDA O PUNTOS PARA DESARROLLAR:</strong>
                <br />
                1. Caracterización del proyecto de acuerdo con los objetivos y alcance propuestos.
                <br />
                2. Documentación que soportan el inicio del proyecto.
              </td>
            </tr>

            {/* OBJETIVO REUNIÓN */}
            <tr>
              <td colSpan={5} style={cellStyle}>
                <strong>OBJETIVO(S) DE LA REUNIÓN:</strong>
                <br />
                Fijar el alcance, objetivo general y objetivos específicos del proyecto:{' '}
                {proyecto.nombreProyecto}
              </td>
            </tr>

            {/* DESARROLLO */}
            <tr>
              <td colSpan={5} style={sectionHeader}>
                DESARROLLO DE LA REUNIÓN
              </td>
            </tr>

            {/* CÓDIGO IDEA */}
            <tr>
              <td colSpan={5} style={cellStyle}>
                <strong>Código y nombre de la Idea de Proyecto:</strong>{' '}
                {acta.codigoIdea} - {proyecto.nombreProyecto}
              </td>
            </tr>

            {/* ÁREA | SUBLÍNEA */}
            <tr>
              <td colSpan={2} style={cellStyle}>
                <strong>Área de conocimiento:</strong> {acta.areaConocimiento}
              </td>
              <td colSpan={3} style={cellStyle}>
                <strong>Sublínea:</strong> {acta.sublinea}
              </td>
            </tr>

            {/* TRL | FÁBRICA | EMPRENDIMIENTO */}
            <tr>
              <td style={cellStyle}>
                <strong>TRL que se pretende realizar:</strong> {acta.trl}
              </td>
              <td colSpan={2} style={cellStyle}>
                <strong>¿Recibido a través de fábrica de productividad?:</strong>{' '}
                {bool(acta.fabricaProductividad)}
              </td>
              <td colSpan={2} style={cellStyle}>
                <strong>¿Recibido a través del área de emprendimiento SENA?:</strong>{' '}
                {bool(acta.emprendimientoSena)}
              </td>
            </tr>

            {/* DISCAPACIDAD | CTI */}
            <tr>
              <td colSpan={2} style={cellStyle}>
                <strong>¿El proyecto está dirigido a personas en condición de discapacidad?:</strong>{' '}
                {bool(acta.discapacidad)}
              </td>
              <td colSpan={3} style={cellStyle}>
                <strong>Articulado con CT+i:</strong> {bool(acta.articuladoCti)}
              </td>
            </tr>

            {/* TALENTOS */}
            <tr>
              <td colSpan={5} style={sectionHeader}>
                TALENTOS QUE PARTICIPAN EN EL PROYECTO
              </td>
            </tr>
            <tr>
              <td style={{ ...headerCell, width: '15%' }}>Interlocutor</td>
              <td colSpan={4} style={headerCell}>
                Talento
              </td>
            </tr>
            <tr>
              <td style={cellStyle}>{acta.esInterlocutor ? 'SI' : 'NO'}</td>
              <td colSpan={4} style={cellStyle}>
                {proyecto.nombreTalento}
              </td>
            </tr>

            {/* OBJETIVOS Y ALCANCE */}
            <tr>
              <td colSpan={5} style={sectionHeader}>
                OBJETIVOS DEL PROYECTO Y ALCANCE
              </td>
            </tr>
            <tr>
              <td colSpan={5} style={cellStyle}>
                <strong>OBJETIVO GENERAL:</strong> {acta.objetivoGeneral}
              </td>
            </tr>

            {/* OBJETIVOS ESPECÍFICOS header */}
            <tr>
              <td colSpan={5} style={{ ...sectionHeader, backgroundColor: '#e8e8e8' }}>
                OBJETIVOS ESPECÍFICOS
              </td>
            </tr>

            {/* Objetivos específicos rows */}
            {acta.objetivosEspecificos.map((obj, i) => (
              <tr key={i}>
                <td
                  style={{
                    ...cellStyle,
                    width: '5%',
                    textAlign: 'center',
                    fontWeight: 'bold',
                  }}
                >
                  {i + 1}
                </td>
                <td colSpan={4} style={cellStyle}>
                  {obj}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ============ PÁGINA 2 ============ */}
      <div
        style={{
          padding: '15mm 15mm 10mm 15mm',
        }}
      >
        {/* Logo SENA */}
        <div style={{ textAlign: 'center', marginBottom: '10px' }}>
          <Image
            src="/logo-sena.png"
            alt="SENA"
            width={70}
            height={70}
            style={{ display: 'inline-block' }}
          />
        </div>

        <table style={tableStyle}>
          <tbody>
            {/* ALCANCE */}
            <tr>
              <td colSpan={4} style={cellStyle}>
                <strong>ALCANCE DEL PROYECTO:</strong> {acta.alcance}
              </td>
            </tr>

            {/* PROPIEDAD INTELECTUAL */}
            <tr>
              <td colSpan={4} style={sectionHeader}>
                DATOS DE LA PROPIEDAD INTELECTUAL
              </td>
            </tr>
            <tr>
              <td colSpan={4} style={{ ...sectionHeader, backgroundColor: '#e8e8e8' }}>
                PERSONAS (TALENTOS)
              </td>
            </tr>
            <tr>
              <td colSpan={4} style={cellStyle}>
                {acta.piPersonas}
              </td>
            </tr>
            <tr>
              <td colSpan={4} style={{ ...sectionHeader, backgroundColor: '#e8e8e8' }}>
                EMPRESAS
              </td>
            </tr>
            <tr>
              <td colSpan={4} style={cellStyle}>
                {acta.piEmpresas}
              </td>
            </tr>
            <tr>
              <td colSpan={4} style={{ ...sectionHeader, backgroundColor: '#e8e8e8' }}>
                GRUPOS DE INVESTIGACIÓN
              </td>
            </tr>
            <tr>
              <td colSpan={4} style={cellStyle}>
                {acta.piGrupos}
              </td>
            </tr>

            {/* CONCLUSIONES */}
            <tr>
              <td colSpan={4} style={sectionHeader}>
                CONCLUSIONES
              </td>
            </tr>
            <tr>
              <td colSpan={4} style={cellStyle}>
                {acta.conclusiones}
              </td>
            </tr>

            {/* COMPROMISOS */}
            <tr>
              <td colSpan={4} style={sectionHeader}>
                ESTABLECIMIENTO Y ACEPTACIÓN DE COMPROMISOS
              </td>
            </tr>
            <tr>
              <td style={headerCell}>ACTIVIDAD / DECISIÓN</td>
              <td style={headerCell}>FECHA</td>
              <td style={headerCell}>RESPONSABLE</td>
              <td style={headerCell}>FIRMA O PARTICIPACIÓN VIRTUAL</td>
            </tr>
            <tr>
              <td style={cellStyle}>{acta.compromisoActividad || 'NO APLICA'}</td>
              <td style={cellStyle}>{acta.compromisoFecha || 'NO APLICA'}</td>
              <td style={cellStyle}>{acta.compromisoResponsable || 'NO APLICA'}</td>
              <td style={{ ...cellStyle, height: '40px' }}>
                {acta.compromisoFirmaAplica ? '' : 'NO APLICA'}
              </td>
            </tr>

            {/* ASISTENTES */}
            <tr>
              <td colSpan={4} style={sectionHeader}>
                DE: ASISTENTES Y APROBACIÓN DE DECISIONES:
              </td>
            </tr>
            <tr>
              <td style={headerCell}>NOMBRE</td>
              <td style={headerCell}>DEPENDENCIA / EMPRESA</td>
              <td style={headerCell}>APRUEBA (SI/NO)</td>
              <td style={headerCell}>FIRMA O PARTICIPACIÓN VIRTUAL</td>
            </tr>
            <tr>
              <td style={{ ...cellStyle, fontWeight: 'bold', height: '50px' }}>
                {proyecto.nombreTalento}
              </td>
              <td style={cellStyle}>{acta.talentoDependencia || ''}</td>
              <td style={cellStyle}>{acta.talentoAprueba || ''}</td>
              <td style={cellStyle}></td>
            </tr>
            <tr>
              <td style={{ ...cellStyle, fontWeight: 'bold', height: '50px' }}>
                {acta.nombreExperto}
              </td>
              <td style={cellStyle}>{acta.expertoDependencia || ''}</td>
              <td style={cellStyle}>{acta.expertoAprueba || ''}</td>
              <td style={cellStyle}></td>
            </tr>

            {/* DATOS PERSONALES */}
            <tr>
              <td colSpan={4} style={{ ...cellStyle, fontSize: '9px', fontStyle: 'italic' }}>
                De acuerdo con La Ley 1581 de 2012, Protección de Datos Personales, el Servicio
                Nacional de Aprendizaje SENA, se compromete a garantizar la seguridad y protección
                de los datos personales que se encuentran almacenados en este documento, y les dará
                el tratamiento correspondiente en cumplimiento de lo establecido legalmente.
              </td>
            </tr>

            {/* ANEXOS */}
            <tr>
              <td colSpan={4} style={sectionHeader}>
                ANEXOS
              </td>
            </tr>
            <tr>
              <td colSpan={4} style={{ ...cellStyle, textAlign: 'center' }}>
                NO APLICA
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}
