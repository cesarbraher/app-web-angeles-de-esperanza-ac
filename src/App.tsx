/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MessageCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import { AndroidBottomNav } from './components/AndroidBottomNav';
import { AndroidMoreSheet } from './components/AndroidMoreSheet';
import { ArchivoTecnicoView } from './components/ArchivoTecnicoView';
import { ComingSoonView } from './components/ComingSoonView';
import { CommunityView } from './components/CommunityView';
import { ContactView } from './components/ContactView';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { InstitutionView } from './components/InstitutionView';
import { OfflineIndicator } from './components/OfflineIndicator';
import { PrivacyView } from './components/PrivacyView';
import { ProgramView } from './components/ProgramView';
import { TeamView } from './components/TeamView';
import {
  INSTITUTION_INFO,
  PAGE_METADATA,
  SHARED_BANNER_IMAGE,
  type PageRoute,
} from './data/aeacData';
import { ARCHIVO_TECNICO_PATH } from './data/archivoTecnicoData';

const VALID_ROUTES = new Set<PageRoute>(Object.keys(PAGE_METADATA) as PageRoute[]);

function checkIsArchivoTecnicoLocation(): boolean {
  try {
    const cleanPath = window.location.pathname.replace(/\/+$/, '');
    if (cleanPath === ARCHIVO_TECNICO_PATH) {
      return true;
    }
    const param = new URLSearchParams(window.location.search).get('seccion');
    return param === 'archivo-tecnico-2027';
  } catch {
    return false;
  }
}

function getInitialRoute(): PageRoute {
  try {
    const param = new URLSearchParams(window.location.search).get('seccion') as PageRoute | null;
    if (param && VALID_ROUTES.has(param)) {
      return param;
    }
  } catch {
    // Ignore URL parsing errors
  }
  return 'inicio';
}

function upsertMetaTag(attrName: 'name' | 'property', attrValue: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attrName}="${attrValue}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertCanonicalLink(href: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export default function App() {
  const [isArchivoTecnico, setIsArchivoTecnico] = useState<boolean>(checkIsArchivoTecnicoLocation);
  const [activeRoute, setActiveRoute] = useState<PageRoute>(getInitialRoute);
  const [routeHistory, setRouteHistory] = useState<PageRoute[]>([]);
  const [isMoreOpen, setIsMoreOpen] = useState(false);

  useEffect(() => {
    const manifestLink = document.head.querySelector<HTMLLinkElement>('link[rel="manifest"]');
    const iconLink = document.head.querySelector<HTMLLinkElement>('link[rel="icon"]');

    if (isArchivoTecnico) {
      document.title = 'Archivo Técnico | Ángeles de Esperanza, A.C.';
      upsertMetaTag('name', 'robots', 'noindex, nofollow');
      upsertMetaTag('name', 'theme-color', '#0F172A');
      upsertMetaTag(
        'name',
        'description',
        'Sistema interno de consulta rápida de documentación legal, sanitaria y fiscal.',
      );
      if (manifestLink) {
        manifestLink.setAttribute('href', '/archivo-tecnico.webmanifest');
      }
      if (iconLink) {
        iconLink.setAttribute('type', 'image/svg+xml');
        iconLink.setAttribute('href', '/archivo-tecnico-icon.svg');
      }
      return;
    }

    const meta = PAGE_METADATA[activeRoute];
    const origin = window.location.origin;
    const bannerUrl = `${origin}${SHARED_BANNER_IMAGE}`;
    const currentUrl = `${origin}${window.location.pathname}${window.location.search}`;

    document.title = meta.title;
    upsertMetaTag('name', 'robots', 'index, follow');
    upsertMetaTag('name', 'theme-color', '#FAF9F6');
    upsertMetaTag('name', 'description', meta.description);
    upsertMetaTag('property', 'og:title', meta.title);
    upsertMetaTag('property', 'og:description', meta.description);
    upsertMetaTag('property', 'og:url', currentUrl);
    upsertMetaTag('property', 'og:image', bannerUrl);
    upsertMetaTag('property', 'og:image:secure_url', bannerUrl);
    upsertMetaTag('property', 'og:image:alt', meta.bannerAlt);
    upsertMetaTag('name', 'twitter:title', meta.title);
    upsertMetaTag('name', 'twitter:description', meta.description);
    upsertMetaTag('name', 'twitter:image', bannerUrl);
    upsertMetaTag('name', 'twitter:image:alt', meta.bannerAlt);
    upsertCanonicalLink(currentUrl);
    if (manifestLink) {
      manifestLink.setAttribute('href', '/manifest.webmanifest');
    }
    if (iconLink) {
      iconLink.setAttribute('type', 'image/png');
      iconLink.setAttribute('href', '/pwa-192x192.png');
    }
  }, [activeRoute, isArchivoTecnico]);

  useEffect(() => {
    const handlePopState = () => {
      setIsArchivoTecnico(checkIsArchivoTecnicoLocation());
      setActiveRoute(getInitialRoute());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const syncBrowserUrl = (route: PageRoute) => {
    try {
      const url = new URL(window.location.href);
      url.pathname = '/';
      if (route === 'inicio') {
        url.searchParams.delete('seccion');
      } else {
        url.searchParams.set('seccion', route);
      }
      window.history.pushState({}, '', url.toString());
    } catch {
      // Ignore history errors
    }
  };

  const handleNavigate = (route: PageRoute) => {
    setIsArchivoTecnico(false);
    if (route === activeRoute && !isArchivoTecnico) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setRouteHistory((prev) => [...prev.slice(-10), activeRoute]);
    setActiveRoute(route);
    syncBrowserUrl(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBack = () => {
    const previous = routeHistory[routeHistory.length - 1] ?? 'inicio';
    setRouteHistory((prev) => prev.slice(0, -1));
    setActiveRoute(previous);
    syncBrowserUrl(previous);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (isArchivoTecnico) {
    return (
      <>
        <ArchivoTecnicoView onExitToSite={() => handleNavigate('inicio')} />
        <OfflineIndicator />
      </>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-slate-900">
      <Header
        activeRoute={activeRoute}
        canGoBack={routeHistory.length > 0 || activeRoute !== 'inicio'}
        onBack={handleBack}
        onNavigate={handleNavigate}
        onOpenMenu={() => setIsMoreOpen(true)}
      />

      <main className="flex-1">
        {activeRoute === 'inicio' && <HomeView onNavigate={handleNavigate} />}
        {activeRoute === 'institucion' && <InstitutionView />}
        {activeRoute === 'programa' && <ProgramView />}
        {activeRoute === 'equipo' && <TeamView />}
        {activeRoute === 'comunidad' && <CommunityView />}
        {activeRoute === 'bolsa-trabajo' && (
          <ComingSoonView title="Bolsa de Trabajo" onNavigate={handleNavigate} />
        )}
        {activeRoute === 'consejeria-linea' && (
          <ComingSoonView title="Consejería en Línea" onNavigate={handleNavigate} />
        )}
        {activeRoute === 'expedientes-clinicos' && (
          <ComingSoonView
            title="Sistema Digital de Expedientes Clínicos"
            onNavigate={handleNavigate}
          />
        )}
        {activeRoute === 'contacto' && <ContactView />}
        {activeRoute === 'privacidad' && <PrivacyView onNavigate={handleNavigate} />}
      </main>

      <Footer onNavigate={handleNavigate} />

      <AndroidBottomNav activeRoute={activeRoute} onNavigate={handleNavigate} />

      <AndroidMoreSheet
        isOpen={isMoreOpen}
        activeRoute={activeRoute}
        onClose={() => setIsMoreOpen(false)}
        onNavigate={handleNavigate}
      />

      <OfflineIndicator />

      {/* Desktop WhatsApp Floating Action Button (hidden on mobile where Bottom Nav is active) */}
      <a
        href={`https://wa.me/${INSTITUTION_INFO.whatsappRaw}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Atención inmediata por WhatsApp ${INSTITUTION_INFO.whatsapp}`}
        title={`WhatsApp ${INSTITUTION_INFO.whatsapp}`}
        className="hidden lg:flex fixed bottom-5 right-5 z-30 w-12 h-12 rounded-full bg-[#25D366] text-slate-950 shadow-md items-center justify-center hover:scale-105 transition-transform duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
      >
        <MessageCircle className="w-6 h-6" />
      </a>
    </div>
  );
}
