import React, { useEffect, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { CareersPage } from './components/CareersPage';
import { Changelog } from './components/Changelog';
import { ComparisonSection } from './components/ComparisonSection';
import { ContactSection } from './components/ContactSection';
import { DownloadApkModal } from './components/DownloadApkModal';
import { FaqAccordion } from './components/FaqAccordion';
import { FeaturesBento } from './components/FeaturesBento';
import { FloatingSupportPill } from './components/FloatingSupportPill';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { HowItWorks } from './components/HowItWorks';
import { LegalModal } from './components/LegalModal';
import { Navbar } from './components/Navbar';
import { PressKitModal } from './components/PressKitModal';
import { PricingSection } from './components/PricingSection';
import { PrivacyProof } from './components/PrivacyProof';
import { SupportPage } from './components/SupportPage';
import { UserGuidePage } from './components/UserGuidePage';
import type { LegalDocument, SiteRoute } from './types/site';

const THEME_STORAGE_KEY = 'copycat-theme';

function getInitialTheme(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(THEME_STORAGE_KEY) === 'dark';
  } catch {
    return false;
  }
}

function getRouteFromHash(): SiteRoute {
  if (typeof window === 'undefined') return 'home';
  if (window.location.hash === '#careers') return 'careers';
  if (window.location.hash === '#guide') return 'guide';
  if (window.location.hash === '#support') return 'support';
  return 'home';
}

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(getInitialTheme);
  const [activeRoute, setActiveRoute] = useState<SiteRoute>(getRouteFromHash);
  const [demoTriggerCount, setDemoTriggerCount] = useState(0);
  const [activeLegalDoc, setActiveLegalDoc] = useState<LegalDocument['id'] | null>(null);
  const [downloadModalOpen, setDownloadModalOpen] = useState(false);
  const [pressKitOpen, setPressKitOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    const themeColorMeta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (themeColorMeta) {
      themeColorMeta.content = isDark ? '#0A0A0A' : '#FFFFFF';
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [isDark]);

  // Sync canonical link and og:url with active deployment origin
  useEffect(() => {
    const canonicalUrl = `${window.location.origin}${window.location.pathname}`;
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    let ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.content = canonicalUrl;
  }, []);

  // Sync browser Back/Forward & hashchange with activeRoute
  useEffect(() => {
    const handleHashChange = () => {
      const nextRoute = getRouteFromHash();
      setActiveRoute(nextRoute);
      if (nextRoute === 'careers' || nextRoute === 'guide' || nextRoute === 'support') {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleNavigate = (route: SiteRoute, href?: string) => {
    if (route === 'careers' || route === 'guide' || route === 'support') {
      const targetHash =
        route === 'careers' ? '#careers' : route === 'guide' ? '#guide' : '#support';
      if (window.location.hash !== targetHash) {
        window.location.hash = targetHash;
      }
      setActiveRoute(route);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const sectionId = href?.startsWith('#') ? href.slice(1) : 'top';
    const wasOnSubpage = activeRoute !== 'home';

    if (
      window.location.hash === '#careers' ||
      window.location.hash === '#guide' ||
      window.location.hash === '#support'
    ) {
      window.history.pushState(null, '', href ?? '#top');
    }
    setActiveRoute('home');

    if (wasOnSubpage) {
      requestAnimationFrame(() => {
        if (sectionId === 'top') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          scrollToSection(sectionId);
        }
      });
    } else if (sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      scrollToSection(sectionId);
    }
  };

  const handleTryDemo = () => {
    setDemoTriggerCount((c) => c + 1);
    if (activeRoute !== 'home') {
      handleNavigate('home', '#live-demo');
      return;
    }
    const demoEl = document.getElementById('live-demo');
    if (demoEl) {
      demoEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleOpenGuide = () => {
    handleNavigate('guide', '#guide');
  };

  const handleSelectPlan = (planName: string) => {
    if (planName.toLowerCase().includes('free')) {
      setDownloadModalOpen(true);
      return;
    }
    scrollToSection('contact');
  };

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#111111] dark:bg-[#0A0A0A] dark:text-[#FAFAFA]">
      <Navbar
        isDark={isDark}
        activeRoute={activeRoute}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onNavigate={handleNavigate}
        onPrimaryAction={() => setDownloadModalOpen(true)}
      />

      <main>
        {activeRoute === 'careers' ? (
          <CareersPage onBackHome={() => handleNavigate('home', '#top')} />
        ) : activeRoute === 'guide' ? (
          <UserGuidePage
            onBackHome={() => handleNavigate('home', '#top')}
            onTryDemo={handleTryDemo}
          />
        ) : activeRoute === 'support' ? (
          <SupportPage onBackHome={() => handleNavigate('home', '#top')} />
        ) : (
          <>
            <Hero
              onDownloadClick={() => setDownloadModalOpen(true)}
              onTryDemoClick={handleTryDemo}
              demoTriggerCount={demoTriggerCount}
            />
            <FeaturesBento />
            <HowItWorks onOpenGuide={handleOpenGuide} />
            <ComparisonSection />
            <PrivacyProof />
            <PricingSection onSelectPlan={handleSelectPlan} />
            <FaqAccordion onOpenGuide={handleOpenGuide} />
            <ContactSection />
            <Changelog />
          </>
        )}
      </main>

      <Footer
        onOpenLegalModal={(docId) => setActiveLegalDoc(docId)}
        onOpenPressKit={() => setPressKitOpen(true)}
        onNavigate={handleNavigate}
      />

      <FloatingSupportPill
        visible={
          activeRoute !== 'support' &&
          !downloadModalOpen &&
          !pressKitOpen &&
          activeLegalDoc === null
        }
        onOpenSupport={() => handleNavigate('support', '#support')}
      />

      <DownloadApkModal
        isOpen={downloadModalOpen}
        onClose={() => setDownloadModalOpen(false)}
        onOpenGuide={handleOpenGuide}
      />

      <LegalModal
        docId={activeLegalDoc}
        onClose={() => setActiveLegalDoc(null)}
      />

      <PressKitModal
        isOpen={pressKitOpen}
        onClose={() => setPressKitOpen(false)}
      />

      {import.meta.env.PROD && <Analytics />}
    </div>
  );
}
