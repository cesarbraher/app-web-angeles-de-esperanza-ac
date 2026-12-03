export interface ArchivoDocument {
  id: string;
  name: string;
  fileName: string;
  pdfUrl: string;
  downloadUrl?: string;
  viewUrl?: string;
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
export const ARCHIVO_TECNICO_PATH = '/archivo-tecnico-2027';

function driveDoc(
  id: string,
  name: string,
  fileName: string,
  driveFileId: string,
  referenceCode: string,
): ArchivoDocument {
  return {
    id,
    name,
    fileName,
    pdfUrl: `https://drive.google.com/file/d/${driveFileId}/preview`,
    downloadUrl: `https://drive.google.com/uc?export=download&id=${driveFileId}`,
    viewUrl: `https://drive.google.com/file/d/${driveFileId}/view`,
    referenceCode,
  };
}

export const ARCHIVO_TECNICO_CATEGORIES: ArchivoCategory[] = [
  {
    id: 'aviso-de-funcionamiento',
    number: '01',
    title: 'Aviso de funcionamiento',
    subtitle: 'Autorización sanitaria de operación vigente',
    documents: [
      driveDoc(
        'aviso-cofepris-principal',
        'Aviso de Funcionamiento',
        'aviso-de-funcionamiento.pdf',
        '1KEFaGafmvaQaZRzuWKM-jFdAoQzD0AXR',
        'DOC-01-A',
      ),
    ],
  },
  {
    id: 'permiso-de-uso-de-suelo',
    number: '02',
    title: 'Permiso de uso de suelo',
    subtitle: 'Factibilidad y uso de suelo municipal',
    documents: [
      driveDoc(
        'uso-suelo-irapuato',
        'Permiso de Uso de Suelo',
        'permiso-de-uso-de-suelo.pdf',
        '10SzGI4y549IbRvoHUVI4IhCM8JDmHjY-',
        'DOC-02-A',
      ),
    ],
  },
  {
    id: 'medico-sanitario-responsable',
    number: '03',
    title: 'Médico sanitario responsable',
    subtitle: 'Acreditación y documentación del responsable médico',
    documents: [
      driveDoc(
        'medico-responsable-sanitario',
        'Responsable Sanitario',
        'responsable-sanitario.pdf',
        '1BRYoyFxDtTiqGg7aOT4lLN7hTXtOBAAQ',
        'DOC-03-A',
      ),
    ],
  },
  {
    id: 'constancia-de-situacion-fiscal',
    number: '04',
    title: 'Constancia de Situación Fiscal',
    subtitle: 'Registro ante el Servicio de Administración Tributaria (SAT)',
    documents: [
      driveDoc(
        'csf-sat-vigente',
        'Constancia de Situación Fiscal — SAT',
        'constancia-situacion-fiscal.pdf',
        '1LWft2IJcyD2YmM3KbhbbRrzpsf07UwuY',
        'DOC-04-A',
      ),
    ],
  },
  {
    id: 'registro-digital-de-cofepris',
    number: '05',
    title: 'Registro Digital de Cofepris',
    subtitle: 'Comprobante y folio digital ante COFEPRIS',
    documents: [],
  },
  {
    id: 'verificaciones-sanitarias',
    number: '06',
    title: 'Verificaciones Sanitarias',
    subtitle: 'Actas de inspección, dictámenes y visitas sanitarias',
    documents: [
      driveDoc(
        'verificacion-sanitaria-acta',
        'Verificación Sanitaria',
        'verificacion-sanitaria.pdf',
        '1T44PoWmzO8bNSrpYU4V5nDVQPhXX9kSY',
        'DOC-06-A',
      ),
    ],
  },
];
