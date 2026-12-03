import {
  AlertCircle,
  ArrowLeft,
  ChevronDown,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  FileCheck2,
  FileText,
  FolderLock,
  Lock,
  LogOut,
  Share,
  ShieldCheck,
  Smartphone,
  X,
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

function ArchivoLogo({ size = 'md' }: { size?: 'md' | 'lg' }) {
  const boxClass = size === 'lg' ? 'w-14 h-14 rounded-2xl p-1.5' : 'w-10 h-10 rounded-xl p-1';
  const titleClass = size === 'lg' ? 'text-2xl sm:text-3xl' : 'text-base sm:text-lg';

  return (
    <div className="flex items-center gap-3">
      <div
        className={`${boxClass} bg-white border border-slate-200 shadow-xs flex items-center justify-center shrink-0`}
      >
        <img
          src="/assets/aistudio/LOGOTIPO_TRANSPARENTE_13f56971.png"
          alt="Logo Ángeles de Esperanza, A.C."
          className="w-full h-full object-contain"
        />
      </div>
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <span
            className={`font-archivo font-extrabold tracking-tight text-slate-900 leading-none ${titleClass}`}
          >
            ARCHIVO TÉCNICO
          </span>
          <span className="hidden sm:inline-flex items-center rounded-md bg-slate-900 px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-sky-300">
            2007
          </span>
        </div>
        <p className="font-mono text-[11px] text-slate-500 truncate mt-1">
          Ángeles de Esperanza, A.C. · Carpeta Normativa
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

  useEffect(() => {
    if (!activeDoc) return;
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
      await install();
      return;
    }
    setShowInstallGuide(true);
  };

  const toggleCategory = (id: string) => {
    setOpenCategoryId((prev) => (prev === id ? null : id));
  };

  if (!isUnlocked) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col justify-between p-4 sm:p-6 font-archivo">
        <div className="max-w-md w-full mx-auto my-auto">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6">
            <div className="flex items-start justify-between gap-3">
              <ArchivoLogo size="lg" />
            </div>

            <div className="rounded-xl bg-slate-900 text-white p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center shrink-0 text-sky-400">
                <FolderLock className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-sky-300">
                  Acceso Restringido
                </p>
                <p className="text-xs text-slate-300 leading-snug mt-0.5">
                  Sistema interno para consulta rápida en inspecciones.
                </p>
              </div>
            </div>

            <form onSubmit={handleUnlock} className="space-y-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="archivo-password"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
                >
                  Contraseña de acceso
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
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
                    className="w-full min-h-[48px] pl-10 pr-12 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-slate-900"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {authError && (
                <div
                  role="alert"
                  className="flex items-center gap-2 rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs font-medium text-red-700"
                >
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{authError}</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full min-h-[48px] rounded-xl bg-slate-900 hover:bg-slate-800 active:scale-[0.99] text-white text-sm font-semibold transition-all cursor-pointer"
              >
                Ingresar a Archivo Técnico
              </button>
            </form>

            <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={onExitToSite}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-900 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Volver al sitio público</span>
              </button>

              {!isInstalled && (
                <button
                  type="button"
                  onClick={handleInstallClick}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-blue-800 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Instalar App</span>
                </button>
              )}
            </div>
          </div>
        </div>

        <p className="text-center font-mono text-[11px] text-slate-400 pt-4">
          Ángeles de Esperanza, A.C. · /archivo-tecnico-2007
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
    <div className="min-h-screen bg-slate-50 text-slate-900 font-archivo flex flex-col">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-xs border-b border-slate-200">
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
          <ArchivoLogo />

          <div className="flex items-center gap-2 shrink-0">
            {!isInstalled && (
              <button
                type="button"
                onClick={handleInstallClick}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 shrink-0" />
                <span className="hidden sm:inline">Instalar App</span>
                <span className="sm:hidden">App</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleLock}
              title="Bloquear sesión"
              aria-label="Bloquear sesión"
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 text-xs font-semibold transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden sm:inline">Bloquear</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-3xl w-full mx-auto px-4 py-6 sm:py-8 space-y-5">
        <div className="flex items-center justify-between gap-3 px-1">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-600">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>Documentación oficial para inspección</span>
          </div>
          <span className="font-mono text-[11px] text-slate-400">
            {ARCHIVO_TECNICO_CATEGORIES.length} categorías
          </span>
        </div>

        {/* 5-Category Accordion */}
        <section aria-label="Categorías del Archivo Técnico" className="space-y-3">
          {ARCHIVO_TECNICO_CATEGORIES.map((category) => {
            const isOpen = openCategoryId === category.id;

            return (
              <div
                key={category.id}
                className={`rounded-2xl border bg-white transition-shadow ${
                  isOpen
                    ? 'border-slate-900 shadow-sm'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`cat-panel-${category.id}`}
                  onClick={() => toggleCategory(category.id)}
                  className="w-full min-h-[68px] px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 text-left cursor-pointer"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className={`w-9 h-9 rounded-xl font-mono text-xs font-bold flex items-center justify-center shrink-0 transition-colors ${
                        isOpen
                          ? 'bg-slate-900 text-white'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {category.number}
                    </span>
                    <div className="min-w-0">
                      <h2 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                        {category.title}
                      </h2>
                      <p className="text-xs text-slate-500 truncate">{category.subtitle}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 shrink-0">
                    <span className="hidden sm:inline-flex items-center rounded-lg bg-slate-100 px-2 py-1 font-mono text-[11px] font-medium text-slate-600">
                      {category.documents.length}{' '}
                      {category.documents.length === 1 ? 'PDF' : 'PDFs'}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-500 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-slate-900' : ''
                      }`}
                    />
                  </div>
                </button>

                {isOpen && (
                  <div
                    id={`cat-panel-${category.id}`}
                    className="px-4 sm:px-5 pb-4 pt-1 border-t border-slate-100"
                  >
                    <ul className="pl-4 sm:pl-5 border-l-2 border-slate-200 space-y-2 mt-2">
                      {category.documents.map((doc) => (
                        <li key={doc.id} className="relative">
                          <span
                            aria-hidden="true"
                            className="absolute -left-4 sm:-left-5 top-1/2 w-3 sm:w-4 h-px bg-slate-300"
                          />
                          <button
                            type="button"
                            onClick={() => setActiveDoc(doc)}
                            className="w-full min-h-[52px] rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-blue-50/60 hover:border-blue-300 px-3.5 py-2.5 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer group"
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <div className="w-8 h-8 rounded-lg bg-red-50 border border-red-100 text-red-600 flex items-center justify-center shrink-0">
                                <FileText className="w-4 h-4" />
                              </div>
                              <div className="min-w-0">
                                <p className="text-sm font-semibold text-slate-900 group-hover:text-blue-800 truncate">
                                  {doc.name}
                                </p>
                                <p className="font-mono text-[11px] text-slate-500 truncate">
                                  {doc.fileName}
                                </p>
                              </div>
                            </div>

                            <span className="inline-flex items-center gap-1 rounded-lg bg-white border border-slate-200 group-hover:border-blue-300 px-2.5 py-1 text-xs font-semibold text-slate-700 group-hover:text-blue-700 shrink-0">
                              <FileCheck2 className="w-3.5 h-3.5" />
                              <span>Ver PDF</span>
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </section>
      </main>

      <footer className="max-w-3xl w-full mx-auto px-4 py-5 flex items-center justify-between text-xs text-slate-400">
        <button
          type="button"
          onClick={onExitToSite}
          className="inline-flex items-center gap-1.5 hover:text-slate-700 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Sitio principal</span>
        </button>
        <span className="font-mono">Uso interno · AEAC</span>
      </footer>

      {/* Inline PDF Viewer Modal */}
      {activeDoc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pdf-viewer-title"
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex flex-col p-2 sm:p-4"
        >
          <div className="max-w-5xl w-full mx-auto flex-1 bg-white rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden">
            <div className="px-4 py-3 border-b border-slate-200 flex items-center justify-between gap-3 bg-slate-50">
              <div className="min-w-0">
                <h3
                  id="pdf-viewer-title"
                  className="text-sm sm:text-base font-bold text-slate-900 truncate"
                >
                  {activeDoc.name}
                </h3>
                <p className="font-mono text-[11px] text-slate-500 truncate">
                  {activeDoc.fileName}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {pdfStatus === 'ready' && (
                  <>
                    <a
                      href={activeDoc.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 min-h-[38px] px-3 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-xs font-semibold text-slate-700"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Nueva pestaña</span>
                    </a>
                    <a
                      href={activeDoc.pdfUrl}
                      download={activeDoc.fileName}
                      className="inline-flex items-center gap-1.5 min-h-[38px] px-3 rounded-lg bg-slate-900 hover:bg-slate-800 text-xs font-semibold text-white"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Descargar</span>
                    </a>
                  </>
                )}

                <button
                  type="button"
                  onClick={() => setActiveDoc(null)}
                  aria-label="Cerrar visor"
                  className="w-9 h-9 flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-200 hover:text-slate-900 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="flex-1 bg-slate-100 relative">
              {pdfStatus === 'checking' && (
                <div className="absolute inset-0 flex items-center justify-center text-sm text-slate-500">
                  Cargando documento...
                </div>
              )}

              {pdfStatus === 'ready' && (
                <iframe
                  title={activeDoc.name}
                  src={activeDoc.pdfUrl}
                  className="w-full h-full border-0"
                />
              )}

              {pdfStatus === 'missing' && (
                <div className="h-full flex items-center justify-center p-6">
                  <div className="max-w-md w-full bg-white rounded-2xl border border-slate-200 p-6 text-center space-y-3 shadow-xs">
                    <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center mx-auto">
                      <FileText className="w-6 h-6" />
                    </div>
                    <h4 className="text-base font-bold text-slate-900">
                      Documento pendiente de carga
                    </h4>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Sube el archivo PDF al repositorio en la ruta:
                    </p>
                    <p className="font-mono text-[11px] bg-slate-100 border border-slate-200 rounded-lg px-3 py-2 text-slate-800 break-all">
                      public{activeDoc.pdfUrl}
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
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-xs p-0 sm:p-4 font-archivo"
    >
      <div className="w-full sm:max-w-md rounded-t-3xl sm:rounded-2xl bg-white p-6 pb-8 sm:pb-6 shadow-xl border border-slate-200 space-y-5">
        <div className="w-10 h-1.5 bg-slate-300 rounded-full mx-auto sm:hidden" />

        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <img
              src="/archivo-tecnico-icon.svg"
              alt="Ícono Archivo Técnico"
              className="w-12 h-12 rounded-xl border border-slate-200 shrink-0"
            />
            <div>
              <h3 id="at-install-title" className="text-lg font-bold text-slate-900">
                {isIOS ? 'Instalar en iPhone / iPad' : 'Instalar Archivo Técnico'}
              </h3>
              <p className="text-xs text-slate-500">Acceso directo en pantalla de inicio</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ventana"
            className="w-10 h-10 flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {isIOS ? (
          <ol className="space-y-3 text-sm text-slate-700 bg-slate-50 border border-slate-200 rounded-xl p-4">
            <li className="flex items-start gap-2.5">
              <span className="font-mono text-xs font-semibold text-blue-700 mt-0.5">01.</span>
              <span>
                Toca <strong className="font-semibold text-slate-900">Compartir</strong>{' '}
                <Share className="inline w-3.5 h-3.5 text-blue-700" /> en Safari.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="font-mono text-xs font-semibold text-blue-700 mt-0.5">02.</span>
              <span>
                Selecciona{' '}
                <strong className="font-semibold text-slate-900">Agregar a pantalla de inicio</strong>.
              </span>
            </li>
          </ol>
        ) : (
          <ol className="space-y-3 text-sm text-slate-700 bg-slate-50 border border-slate-200 rounded-xl p-4">
            <li className="flex items-start gap-2.5">
              <span className="font-mono text-xs font-semibold text-blue-700 mt-0.5">01.</span>
              <span>
                Abre <strong className="font-semibold text-slate-900">/archivo-tecnico-2007</strong> en{' '}
                <strong className="font-semibold text-slate-900">Google Chrome</strong>.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="font-mono text-xs font-semibold text-blue-700 mt-0.5">02.</span>
              <span>
                Toca el menú <strong className="font-semibold text-slate-900">⋮</strong> y elige{' '}
                <strong className="font-semibold text-slate-900">Instalar aplicación</strong>.
              </span>
            </li>
          </ol>
        )}

        <button
          type="button"
          onClick={onClose}
          className="w-full min-h-[44px] rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 transition-colors cursor-pointer flex items-center justify-center gap-2"
        >
          <Smartphone className="w-4 h-4" />
          <span>Entendido</span>
        </button>
      </div>
    </div>
  );
}
