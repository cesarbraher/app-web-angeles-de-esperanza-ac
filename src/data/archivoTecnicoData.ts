export interface ArchivoDocument {
  id: string;
  name: string;
  fileName: string;
  pdfUrl: string;
  downloadUrl?: string;
  referenceCode?: string;
}

export interface ArchivoCategory {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  documents: ArchivoDocument[];
}

export const ARCHIVO_TECNICO_PASSWORD = 'Angeles-2027';
export const ARCHIVO_TECNICO_AUTH_KEY = 'aeac_archivo_tecnico_unlocked_v1';
export const ARCHIVO_TECNICO_PATH = '/archivo-tecnico-2007';

export const ARCHIVO_TECNICO_CATEGORIES: ArchivoCategory[] = [
  {
    id: 'aviso-de-funcionamiento',
    number: '01',
    title: 'Aviso de funcionamiento',
    subtitle: 'Autorización sanitaria de operación vigente',
    documents: [
      {
        id: 'aviso-cofepris-principal',
        name: 'Aviso de Funcionamiento y Responsable Sanitario',
        fileName: 'aviso-funcionamiento-cofepris.pdf',
        pdfUrl: '/archivo-tecnico-docs/aviso-de-funcionamiento/aviso-funcionamiento-cofepris.pdf',
        referenceCode: 'DOC-01-A',
      },
    ],
  },
  {
    id: 'permiso-de-uso-de-suelo',
    number: '02',
    title: 'Permiso de uso de suelo',
    subtitle: 'Factibilidad y uso de suelo municipal',
    documents: [
      {
        id: 'uso-suelo-irapuato',
        name: 'Permiso Municipal de Uso de Suelo — Irapuato',
        fileName: 'permiso-uso-de-suelo.pdf',
        pdfUrl: '/archivo-tecnico-docs/permiso-de-uso-de-suelo/permiso-uso-de-suelo.pdf',
        referenceCode: 'DOC-02-A',
      },
    ],
  },
  {
    id: 'medico-sanitario-responsable',
    number: '03',
    title: 'Médico sanitario responsable',
    subtitle: 'Acreditación y documentación del responsable médico',
    documents: [
      {
        id: 'medico-nombramiento',
        name: 'Nombramiento de Responsable Sanitario',
        fileName: 'nombramiento-medico-responsable.pdf',
        pdfUrl:
          '/archivo-tecnico-docs/medico-sanitario-responsable/nombramiento-medico-responsable.pdf',
        referenceCode: 'DOC-03-A',
      },
      {
        id: 'medico-cedula',
        name: 'Cédula Profesional del Médico Responsable',
        fileName: 'cedula-profesional-medico.pdf',
        pdfUrl:
          '/archivo-tecnico-docs/medico-sanitario-responsable/cedula-profesional-medico.pdf',
        referenceCode: 'DOC-03-B',
      },
    ],
  },
  {
    id: 'constancia-de-situacion-fiscal',
    number: '04',
    title: 'Constancia de Situación Fiscal',
    subtitle: 'Registro ante el Servicio de Administración Tributaria (SAT)',
    documents: [
      {
        id: 'csf-sat-vigente',
        name: 'Constancia de Situación Fiscal — SAT',
        fileName: 'constancia-situacion-fiscal-sat.pdf',
        pdfUrl:
          '/archivo-tecnico-docs/constancia-de-situacion-fiscal/constancia-situacion-fiscal-sat.pdf',
        referenceCode: 'DOC-04-A',
      },
    ],
  },
  {
    id: 'registro-digital-de-cofepris',
    number: '05',
    title: 'Registro Digital de Cofepris',
    subtitle: 'Comprobante y folio digital ante COFEPRIS',
    documents: [
      {
        id: 'cofepris-registro-digital',
        name: 'Registro Digital de COFEPRIS',
        fileName: 'registro-digital-cofepris.pdf',
        pdfUrl:
          '/archivo-tecnico-docs/registro-digital-de-cofepris/registro-digital-cofepris.pdf',
        referenceCode: 'DOC-05-A',
      },
    ],
  },
  {
    id: 'verificaciones-sanitarias',
    number: '06',
    title: 'Verificaciones Sanitarias',
    subtitle: 'Actas de inspección, dictámenes y visitas sanitarias',
    documents: [
      {
        id: 'verificacion-sanitaria-acta',
        name: 'Actas de Verificación Sanitaria',
        fileName: 'verificaciones-sanitarias.pdf',
        pdfUrl:
          '/archivo-tecnico-docs/verificaciones-sanitarias/verificaciones-sanitarias.pdf',
        referenceCode: 'DOC-06-A',
      },
    ],
  },
];
