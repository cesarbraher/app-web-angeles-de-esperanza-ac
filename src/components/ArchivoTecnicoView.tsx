import {
  AlertCircle,
  ArrowLeft,
  BadgeCheck,
  Building2,
  ChevronDown,
  ClipboardCheck,
  ClipboardList,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  FolderOpen,
  Landmark,
  Lock,
  LogOut,
  Share,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Stethoscope,
  X,
  type LucideIcon,
} from 'lucide-react';
import { type FormEvent, useEffect, useState } from 'react';
import {
  ARCHIVO_TECNICO_AUTH_KEY,
  ARCHIVO_TECNICO_CATEGORIES,
  ARCHIVO_TECNICO_PASSWORD,
  type ArchivoDocument,
} from '../data/archivoTecnicoData';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface ArchivoTecnicoViewProps {
  onExitToSite: () => void;
}

interface CategoryTheme {
  icon: LucideIcon;
  iconBg: string;
  cardOpenBorder: string;
  cardOpenRing: string;
  headerOpenBg: string;
  badgeBg: string;
  badgeText: string;
  branchBorder: string;
  docHover: string;
  ctaBg: string;
}

const CATEGORY_THEMES: Record<string, CategoryTheme> = {
  'aviso-de-funcionamiento': {
    icon: ClipboardCheck,
    iconBg: 'bg-sky-600 text-white shadow-sky-600/25',
    cardOpenBorder: 'border-sky-400',
    cardOpenRing: 'ring-2 ring-sky-100',
    headerOpenBg: 'bg-sky-50/70',
    badgeBg: 'bg-sky-100',
    badgeText: 'text-sky-800',
    branchBorder: 'border-sky-200',
    docHover: 'hover:border-sky-300 hover:bg-sky-50/60',
    ctaBg: 'bg-sky-600 text-white group-hover:bg-sky-700',
  },
  'permiso-de-uso-de-suelo': {
    icon: Building2,
    iconBg: 'bg-emerald-600 text-white shadow-emerald-600/25',
    cardOpenBorder: 'border-emerald-400',
    cardOpenRing: 'ring-2 ring-emerald-100',
    headerOpenBg: 'bg-emerald-50/70',
    badgeBg: 'bg-emerald-100',
    badgeText: 'text-emerald-800',
    branchBorder: 'border-emerald-200',
    docHover: 'hover:border-emerald-300 hover:bg-emerald-50/60',
    ctaBg: 'bg-emerald-600 text-white group-hover:bg-emerald-700',
  },
  'medico-sanitario-responsable': {
    icon: Stethoscope,
    iconBg: 'bg-rose-600 text-white shadow-rose-600/25',
    cardOpenBorder: 'border-rose-400',
    cardOpenRing: 'ring-2 ring-rose-100',
    headerOpenBg: 'bg-rose-50/70',
    badgeBg: 'bg-rose-100',
    badgeText: 'text-rose-800',
    branchBorder: 'border-rose-200',
    docHover: 'hover:border-rose-300 hover:bg-rose-50/60',
    ctaBg: 'bg-rose-600 text-white group-hover:bg-rose-700',
  },
  'constancia-de-situacion-fiscal': {
    icon: Landmark,
    iconBg: 'bg-amber-500 text-white shadow-amber-500/25',
    cardOpenBorder: 'border-amber-400',
    cardOpenRing: 'ring-2 ring-amber-100',
    headerOpenBg: 'bg-amber-50/70',
    badgeBg: 'bg-amber-100',
    badgeText: 'text-amber-900',
    branchBorder: 'border-amber-200',
    docHover: 'hover:border-amber-300 hover:bg-amber-50/60',
    ctaBg: 'bg-amber-600 text-white group-hover:bg-amber-700',
  },
  'registro-digital-de-cofepris': {
    icon: BadgeCheck,
    iconBg: 'bg-indigo-600 text-white shadow-indigo-600/25',
    cardOpenBorder: 'border-indigo-400',
    cardOpenRing: 'ring-2 ring-indigo-100',
    headerOpenBg: 'bg-indigo-50/70',
    badgeBg: 'bg-indigo-100',
    badgeText: 'text-indigo-800',
    branchBorder: 'border-indigo-200',
    docHover: 'hover:border-indigo-300 hover:bg-indigo-50/60',
    ctaBg: 'bg-indigo-600 text-white group-hover:bg-indigo-700',
  },
  'verificaciones-sanitarias': {
    icon: ClipboardList,
    iconBg: 'bg-teal-600 text-white shadow-teal-600/25',
    cardOpenBorder: 'border-teal-400',
    cardOpenRing: 'ring-2 ring-teal-100',
    headerOpenBg: 'bg-teal-50/70',
    badgeBg: 'bg-teal-100',
    badgeText: 'text-teal-800',
    branchBorder: 'border-teal-200',
    docHover: 'hover:border-teal-300 hover:bg-teal-50/60',
    ctaBg: 'bg-teal-600 text-white group-hover:bg-teal-700',
  },
};

const DEFAULT_THEME = CATEGORY_THEMES['aviso-de-funcionamiento'];

function ArchivoLogo({ size = 'md' }: { size?: 'md' | 'lg' }) {
  const boxClass = size === 'lg' ? 'w-16 h-16 rounded-2xl p-2' : 'w-11 h-11 rounded-xl p-1.5';
  const titleClass = size === 'lg' ? 'text-2xl sm:text-3xl' : 'text-lg sm:text-xl';

  return (
    <div className="flex items-center gap-3 min-w-0">
      <div
        className={`${boxClass} bg-white border border-slate-200 shadow-sm flex items-center justify-center shrink-0`}
      >
        <img
          src="/assets/aistudio/LOGOTIPO_TRANSPARENTE_13f56971.png"
          alt="Logo Ángeles de Esperanza, A.C."
          className="w-full h-full object-contain"
        />
      </div>
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <span
            className={`font-archivo font-extrabold tracking-tight text-slate-900 leading-tight ${titleClass}`}
          >
            ARCHIVO TÉCNICO
          </span>
          <span className="inline-flex items-center rounded-md bg-blue-700 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-white">
            2027
          </span>
        </div>
        <p className="text-xs text-slate-500 leading-snug mt-0.5">
          Ángeles de Esperanza, A.C.
        </p>
      </div>
    </div>
  );
}

export function ArchivoTecnicoView({ onExitToSite }: ArchivoTecnicoViewProps) {
  const [isUnlocked, setIsUnlocked] = useState<boolean>(() => {
    try {
      return window.sessionStorage.getItem(ARCHIVO_TECNICO_AUTH_KEY) === '1';
    } catch {
      return false;
    }
  });
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState('');

  const [openCategoryId, setOpenCategoryId] = useState<string | null>(
    ARCHIVO_TECNICO_CATEGORIES[0]?.id ?? null,
  );
  const [activeDoc, setActiveDoc] = useState<ArchivoDocument | null>(null);
  const [pdfStatus, setPdfStatus] = useState<'checking' | 'ready' | 'missing'>('checking');

  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showInstallGuide, setShowInstallGuide] = useState(false);

  const totalDocuments = ARCHIVO_TECNICO_CATEGORIES.reduce(
    (acc, cat) => acc + cat.documents.length,
    0,
  );

  useEffect(() => {
    if (!activeDoc) return;
    if (activeDoc.pdfUrl.startsWith('https://drive.google.com/')) {
      setPdfStatus('ready');
      return;
    }

    let cancelled = false;
    setPdfStatus('checking');

    fetch(activeDoc.pdfUrl, { method: 'HEAD' })
      .then((res) => {
        if (cancelled) return;
        const contentType = res.headers.get('content-type')?.toLowerCase() ?? '';
        if (res.ok && contentType.includes('pdf')) {
          setPdfStatus('ready');
        } else {
          setPdfStatus('missing');
        }
      })
      .catch(() => {
        if (!cancelled) setPdfStatus('missing');
      });

    return () => {
      cancelled = true;
    };
  }, [activeDoc]);

  const handleUnlock = (e: FormEvent) => {
    e.preventDefault();
    if (password.trim() === ARCHIVO_TECNICO_PASSWORD) {
      setIsUnlocked(true);
      setAuthError('');
      setPassword('');
      try {
        window.sessionStorage.setItem(ARCHIVO_TECNICO_AUTH_KEY, '1');
      } catch {
        // Ignore storage errors
      }
    } else {
      setAuthError('Contraseña incorrecta. Verifica e intenta de nuevo.');
    }
  };

  const handleLock = () => {
    setIsUnlocked(false);
    setActiveDoc(null);
    try {
      window.sessionStorage.removeItem(ARCHIVO_TECNICO_AUTH_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const handleInstallClick = async () => {
    if (isInstallable) {
      const accepted = await install();
      if (accepted) return;
    }
    setShowInstallGuide(true);
  };

  const toggleCategory = (id: string) => {
    setOpenCategoryId((prev) => (prev === id ? null : id));
  };

  if (!isUnlocked) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-sky-50 via-slate-50 to-indigo-50 flex flex-col justify-between p-4 sm:p-6 font-archivo pb-safe">
        <div className="max-w-md w-full mx-auto my-auto">
          <div className="bg-white rounded-3xl border border-slate-200/90 shadow-lg shadow-slate-200/60 p-6 sm:p-8 space-y-6">
            <ArchivoLogo size="lg" />

            <div className="rounded-2xl bg-gradient-to-r from-slate-900 to-blue-900 text-white p-4 flex items-center gap-3.5 shadow-sm">
              <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center shrink-0 text-sky-300">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold uppercase tracking-wider text-sky-300">
                  Carpeta de Inspección
                </p>
                <p className="text-sm text-slate-100 leading-snug mt-0.5">
                  Acceso rápido a documentos oficiales en PDF.
                </p>
              </div>
            </div>

            <form onSubmit={handleUnlock} className="space-y-4">
              <div className="space-y-2">
                <label
                  htmlFor="archivo-password"
                  className="block text-sm font-bold text-slate-800"
                >
                  Contraseña de acceso
                </label>
                <div className="relative">
                  <Lock className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="archivo-password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (authError) setAuthError('');
                    }}
                    placeholder="Ingresa la contraseña"
                    autoComplete="current-password"
                    autoFocus
                    className="w-full min-h-[52px] pl-11 pr-12 rounded-2xl border-2 border-slate-200 bg-slate-50/50 text-base text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-xl text-slate-500 hover:bg-slate-200/70 cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {authError && (
                <div
                  role="alert"
                  className="flex items-center gap-2.5 rounded-2xl bg-red-50 border border-red-200 px-4 py-3 text-sm font-medium text-red-700"
                >
                  <AlertCircle className="w-5 h-5 shrink-0" />
                  <span>{authError}</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full min-h-[52px] rounded-2xl bg-blue-700 hover:bg-blue-800 active:scale-[0.98] text-white text-base font-bold shadow-md shadow-blue-700/20 transition-all cursor-pointer"
              >
                Entrar al Archivo Técnico
              </button>
            </form>

            <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={onExitToSite}
                className="inline-flex items-center gap-1.5 min-h-[40px] text-sm font-semibold text-slate-500 hover:text-slate-900 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Sitio público</span>
              </button>

              {!isInstalled && (
                <button
                  type="button"
                  onClick={handleInstallClick}
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 rounded-xl bg-sky-50 border border-sky-200 text-sm font-bold text-blue-700 hover:bg-sky-100 cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>Instalar App</span>
                </button>
              )}
            </div>
          </div>
        </div>

        <p className="text-center font-mono text-xs text-slate-400 pt-5">
          Ángeles de Esperanza, A.C. · /archivo-tecnico-2027
        </p>

        {showInstallGuide && (
          <InstallGuideModal
            isIOS={isIOS}
            onClose={() => setShowInstallGuide(false)}
          />
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-sky-50/40 to-slate-100 text-slate-900 font-archivo flex flex-col pb-safe">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-2xs">
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
          <ArchivoLogo />

          <div className="flex items-center gap-2 shrink-0">
            {!isInstalled && (
              <button
                type="button"
                onClick={handleInstallClick}
                className="inline-flex items-center gap-1.5 min-h-[42px] px-3.5 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 active:scale-[0.97] text-white text-xs sm:text-sm font-bold shadow-xs transition-all cursor-pointer"
              >
                <Download className="w-4 h-4 shrink-0" />
                <span>Instalar App</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleLock}
              title="Bloquear sesión"
              aria-label="Bloquear sesión"
              className="inline-flex items-center gap-1.5 min-h-[42px] px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 active:scale-[0.97] text-slate-700 text-xs sm:text-sm font-semibold transition-all cursor-pointer"
            >
              <LogOut className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">Bloquear</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-3xl w-full mx-auto px-4 py-5 sm:py-8 space-y-5">
        {/* Friendly Visual Banner */}
        <section className="rounded-3xl bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-900 text-white p-5 sm:p-6 shadow-md">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-sky-200">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Consulta rápida de inspección</span>
              </div>
              <h1 className="font-archivo text-2xl sm:text-3xl font-extrabold tracking-tight text-white leading-tight">
                Documentos Oficiales
              </h1>
              <p className="text-sm text-slate-200 leading-relaxed">
                Toca una categoría para desplegar y abrir sus archivos PDF aquí mismo.
              </p>
            </div>

            <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 bg-white/10 rounded-2xl px-4 py-3 shrink-0">
              <div className="flex items-center gap-2 text-sky-200">
                <FolderOpen className="w-5 h-5" />
                <span className="text-sm font-bold text-white">
                  {ARCHIVO_TECNICO_CATEGORIES.length} Categorías
                </span>
              </div>
              <span className="font-mono text-xs text-sky-200">
                {totalDocuments} PDFs listos
              </span>
            </div>
          </div>
        </section>

        {/* 6-Category Colorful Accordion */}
        <section aria-label="Categorías del Archivo Técnico" className="space-y-3.5">
          {ARCHIVO_TECNICO_CATEGORIES.map((category) => {
            const isOpen = openCategoryId === category.id;
            const theme = CATEGORY_THEMES[category.id] ?? DEFAULT_THEME;
            const IconComponent = theme.icon;

            return (
              <div
                key={category.id}
                className={`rounded-3xl border-2 bg-white overflow-hidden transition-all ${
                  isOpen
                    ? `${theme.cardOpenBorder} ${theme.cardOpenRing} shadow-md`
                    : 'border-slate-200/90 hover:border-slate-300 shadow-xs'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`cat-panel-${category.id}`}
                  onClick={() => toggleCategory(category.id)}
                  className={`w-full min-h-[80px] px-4 sm:px-5 py-4 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer active:scale-[0.99] ${
                    isOpen ? theme.headerOpenBg : 'bg-white hover:bg-slate-50/80'
                  }`}
                >
                  <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                    <div
                      className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl shadow-md flex items-center justify-center shrink-0 ${theme.iconBg}`}
                    >
                      <IconComponent className="w-6 h-6 sm:w-7 sm:h-7" />
                    </div>

                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`inline-flex items-center rounded-md px-2 py-0.5 font-mono text-[11px] font-bold ${theme.badgeBg} ${theme.badgeText}`}
                        >
                          {category.number}
                        </span>
                        <span className="font-mono text-xs font-semibold text-slate-500">
                          {category.documents.length}{' '}
                          {category.documents.length === 1 ? 'documento' : 'documentos'}
                        </span>
                      </div>
                      <h2 className="font-archivo text-lg sm:text-xl font-extrabold text-slate-900 leading-snug">
                        {category.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-600 leading-snug">
                        {category.subtitle}
                      </p>
                    </div>
                  </div>

                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                      isOpen ? 'bg-white text-slate-900 shadow-xs' : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    <ChevronDown
                      className={`w-5 h-5 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </div>
                </button>

                {isOpen && (
                  <div
                    id={`cat-panel-${category.id}`}
                    className="px-4 sm:px-5 pb-5 pt-2 border-t border-slate-100 bg-white"
                  >
                    {category.documents.length === 0 ? (
                      <div className="mt-2 rounded-2xl border border-dashed border-slate-200 bg-slate-50 px-4 py-4 text-center text-sm text-slate-500">
                        Próximamente: aún no hay archivos PDF cargados en esta categoría.
                      </div>
                    ) : (
                      <ul className={`pl-3.5 sm:pl-5 border-l-2 ${theme.branchBorder} space-y-2.5 mt-2`}>
                        {category.documents.map((doc) => (
                          <li key={doc.id} className="relative">
                            <span
                              aria-hidden="true"
                              className={`absolute -left-3.5 sm:-left-5 top-1/2 w-2.5 sm:w-4 h-0.5 ${theme.branchBorder} bg-current opacity-40`}
                            />
                            <button
                              type="button"
                              onClick={() => setActiveDoc(doc)}
                              className={`w-full min-h-[64px] rounded-2xl border border-slate-200 bg-slate-50/70 ${theme.docHover} px-3.5 sm:px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-left transition-all active:scale-[0.985] cursor-pointer group`}
                            >
                              <div className="flex items-start sm:items-center gap-3 min-w-0">
                                <div className="w-10 h-10 rounded-xl bg-red-100 border border-red-200 text-red-600 flex items-center justify-center shrink-0 mt-0.5 sm:mt-0">
                                  <FileText className="w-5 h-5" />
                                </div>
                                <div className="min-w-0 space-y-0.5">
                                  <p className="text-base font-bold text-slate-900 leading-snug">
                                    {doc.name}
                                  </p>
                                  <p className="font-mono text-xs text-slate-500 break-all">
                                    {doc.fileName}
                                  </p>
                                </div>
                              </div>

                              <span
                                className={`inline-flex items-center justify-center gap-1.5 self-end sm:self-center rounded-xl px-3.5 py-2 text-xs sm:text-sm font-bold shadow-2xs transition-colors shrink-0 ${theme.ctaBg}`}
                              >
                                <Eye className="w-4 h-4" />
                                <span>Ver PDF</span>
                              </span>
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </section>
      </main>

      <footer className="max-w-3xl w-full mx-auto px-4 py-6 flex flex-wrap items-center justify-between gap-3 text-sm text-slate-500">
        <button
          type="button"
          onClick={onExitToSite}
          className="inline-flex items-center gap-1.5 min-h-[40px] font-semibold hover:text-slate-900 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Ir al sitio principal</span>
        </button>
        <span className="font-mono text-xs text-slate-400">Uso interno · AEAC 2027</span>
      </footer>

      {/* Inline PDF Viewer Modal */}
      {activeDoc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pdf-viewer-title"
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex flex-col p-0 sm:p-4"
        >
          <div className="max-w-5xl w-full mx-auto flex-1 bg-white sm:rounded-3xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden">
            <div className="px-4 py-3.5 border-b border-slate-200 flex items-center justify-between gap-3 bg-slate-50">
              <div className="min-w-0">
                <h3
                  id="pdf-viewer-title"
                  className="text-base sm:text-lg font-extrabold text-slate-900 leading-snug"
                >
                  {activeDoc.name}
                </h3>
                <p className="font-mono text-xs text-slate-500 break-all">
                  {activeDoc.fileName}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {pdfStatus === 'ready' && (
                  <>
                    <a
                      href={activeDoc.viewUrl ?? activeDoc.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 min-h-[42px] px-3 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-xs sm:text-sm font-bold text-slate-700"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span className="hidden sm:inline">Abrir</span>
                    </a>
                    <a
                      href={activeDoc.downloadUrl ?? activeDoc.pdfUrl}
                      download={activeDoc.fileName}
                      className="inline-flex items-center gap-1.5 min-h-[42px] px-3.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-xs sm:text-sm font-bold text-white"
                    >
                      <Download className="w-4 h-4" />
                      <span className="hidden sm:inline">Descargar</span>
                    </a>
                  </>
                )}

                <button
                  type="button"
                  onClick={() => setActiveDoc(null)}
                  aria-label="Cerrar visor"
                  className="w-11 h-11 flex items-center justify-center rounded-xl bg-slate-200/70 text-slate-700 hover:bg-slate-300 hover:text-slate-950 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="flex-1 bg-slate-100 relative">
              {pdfStatus === 'checking' && (
                <div className="absolute inset-0 flex items-center justify-center text-base font-medium text-slate-500">
                  Cargando documento...
                </div>
              )}

              {pdfStatus === 'ready' && (
                <iframe
                  title={activeDoc.name}
                  src={activeDoc.pdfUrl}
                  allow="autoplay"
                  className="w-full h-full border-0"
                />
              )}

              {pdfStatus === 'missing' && (
                <div className="h-full flex items-center justify-center p-5">
                  <div className="max-w-md w-full bg-white rounded-3xl border border-slate-200 p-6 sm:p-7 text-center space-y-4 shadow-sm">
                    <div className="w-14 h-14 rounded-2xl bg-amber-100 border border-amber-200 text-amber-600 flex items-center justify-center mx-auto">
                      <FileText className="w-7 h-7" />
                    </div>
                    <h4 className="text-lg font-extrabold text-slate-900">
                      Documento pendiente de enlace
                    </h4>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      Comparte el archivo en Google Drive para vincular este PDF directamente.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {showInstallGuide && (
        <InstallGuideModal
          isIOS={isIOS}
          onClose={() => setShowInstallGuide(false)}
        />
      )}
    </div>
  );
}

function InstallGuideModal({ isIOS, onClose }: { isIOS: boolean; onClose: () => void }) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="at-install-title"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/55 backdrop-blur-xs p-0 sm:p-4 font-archivo"
    >
      <div className="w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl bg-white p-6 pb-8 sm:pb-6 shadow-2xl border border-slate-200 space-y-5">
        <div className="w-12 h-1.5 bg-slate-300 rounded-full mx-auto sm:hidden" />

        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <img
              src="/archivo-tecnico-icon.svg"
              alt="Ícono Archivo Técnico"
              className="w-14 h-14 rounded-2xl border border-slate-200 shrink-0 shadow-xs"
            />
            <div>
              <h3 id="at-install-title" className="text-xl font-extrabold text-slate-900 leading-tight">
                {isIOS ? 'Instalar en iPhone / iPad' : 'Instalar Archivo Técnico'}
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                Acceso directo en pantalla de inicio
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ventana"
            className="w-11 h-11 flex items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {isIOS ? (
          <ol className="space-y-3.5 text-sm sm:text-base text-slate-700 bg-sky-50/70 border border-sky-200 rounded-2xl p-4">
            <li className="flex items-start gap-2.5">
              <span className="font-mono text-xs font-bold text-blue-700 mt-1">01.</span>
              <span>
                Toca <strong className="font-bold text-slate-900">Compartir</strong>{' '}
                <Share className="inline w-4 h-4 text-blue-700" /> en la barra de Safari.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="font-mono text-xs font-bold text-blue-700 mt-1">02.</span>
              <span>
                Selecciona{' '}
                <strong className="font-bold text-slate-900">Agregar a pantalla de inicio</strong>.
              </span>
            </li>
          </ol>
        ) : (
          <ol className="space-y-3.5 text-sm sm:text-base text-slate-700 bg-sky-50/70 border border-sky-200 rounded-2xl p-4">
            <li className="flex items-start gap-2.5">
              <span className="font-mono text-xs font-bold text-blue-700 mt-1">01.</span>
              <span>
                Abre <strong className="font-bold text-slate-900">/archivo-tecnico-2027</strong> en{' '}
                <strong className="font-bold text-slate-900">Google Chrome</strong>.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="font-mono text-xs font-bold text-blue-700 mt-1">02.</span>
              <span>
                Toca el menú <strong className="font-bold text-slate-900">⋮</strong> y elige{' '}
                <strong className="font-bold text-slate-900">Instalar aplicación</strong>.
              </span>
            </li>
          </ol>
        )}

        <button
          type="button"
          onClick={onClose}
          className="w-full min-h-[48px] rounded-2xl bg-blue-700 text-white text-base font-bold hover:bg-blue-800 transition-colors cursor-pointer flex items-center justify-center gap-2"
        >
          <Smartphone className="w-5 h-5" />
          <span>Entendido</span>
        </button>
      </div>
    </div>
  );
}
