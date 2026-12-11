import { useMemo, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PresentationSection } from './components/PresentationSection';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { SocialProofSection } from './components/SocialProofSection';
import { ContactFooterSection } from './components/ContactFooterSection';
import { CertificateModal, LightboxEntry, PortfolioLightbox } from './components/Modals';
import { BEFORE_AFTER_CASE, PORTFOLIO_ITEMS } from './data/brandData';

export default function App() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [certificateOpen, setCertificateOpen] = useState(false);

  const allLightboxItems: LightboxEntry[] = useMemo(
    () => [
      ...PORTFOLIO_ITEMS,
      BEFORE_AFTER_CASE.before,
      BEFORE_AFTER_CASE.after,
    ],
    [],
  );

  const handleOpenLightboxById = (itemId: string) => {
    const idx = allLightboxItems.findIndex((item) => item.id === itemId);
    if (idx >= 0) {
      setLightboxIndex(idx);
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-[#F5F5F5]">
      <Navbar />

      <main>
        <HeroSection />
        <PresentationSection onOpenCertificate={() => setCertificateOpen(true)} />
        <ServicesSection />
        <PortfolioSection onOpenLightbox={handleOpenLightboxById} />
        <SocialProofSection onOpenCertificate={() => setCertificateOpen(true)} />
      </main>

      <ContactFooterSection onOpenCertificate={() => setCertificateOpen(true)} />

      <PortfolioLightbox
        items={allLightboxItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />

      <CertificateModal
        open={certificateOpen}
        onClose={() => setCertificateOpen(false)}
      />
    </div>
  );
}
