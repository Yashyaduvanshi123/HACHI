import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { AuthModal } from './components/AuthModal';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { MenuCategoryPage } from './components/MenuCategoryPage';
import { MenuShowcaseSection } from './components/MenuShowcaseSection';
import { Navbar } from './components/Navbar';
import { OurStorySection } from './components/OurStorySection';
import { SignatureDishesSection } from './components/SignatureDishesSection';
import { VisitSection } from './components/VisitSection';
import { WhatsAppModal } from './components/WhatsAppModal';
import { buildWhatsAppHref } from './data/hachiData';

export function App() {
  const [selectedCategoryPage, setSelectedCategoryPage] = useState<string | null>(null);
  const [whatsappModal, setWhatsappModal] = useState<{
    open: boolean;
    itemLabel?: string;
  }>({ open: false });
  const [authModal, setAuthModal] = useState<{
    open: boolean;
    mode: 'login' | 'signup';
  }>({ open: false, mode: 'login' });

  const handleOrderClick = (itemLabel?: string) => {
    const href = buildWhatsAppHref(itemLabel);
    if (href) {
      window.open(href, '_blank', 'noopener,noreferrer');
      return;
    }
    setWhatsappModal({ open: true, itemLabel });
  };

  return (
    <div className="min-h-screen bg-cream text-espresso flex flex-col">
      <Navbar
        onAuthClick={(mode) => setAuthModal({ open: true, mode })}
        onNavigate={() => setSelectedCategoryPage(null)}
      />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          {selectedCategoryPage ? (
            <MenuCategoryPage
              key={selectedCategoryPage}
              categoryId={selectedCategoryPage}
              onBack={() => setSelectedCategoryPage(null)}
              onSelectCategory={(id) => setSelectedCategoryPage(id)}
              onOrderClick={handleOrderClick}
            />
          ) : (
            <div key="home-sections">
              <HeroSection />
              <MenuShowcaseSection
                onOpenCategoryPage={(tabId) => setSelectedCategoryPage(tabId)}
              />
              <SignatureDishesSection
                onExploreCategory={(tabId) => setSelectedCategoryPage(tabId)}
              />
              <OurStorySection />
              <VisitSection onOrderClick={handleOrderClick} />
            </div>
          )}
        </AnimatePresence>
      </main>

      <Footer onOrderClick={handleOrderClick} />

      <WhatsAppModal
        isOpen={whatsappModal.open}
        itemLabel={whatsappModal.itemLabel}
        onClose={() => setWhatsappModal({ open: false })}
      />

      <AuthModal
        isOpen={authModal.open}
        mode={authModal.mode}
        onModeChange={(mode) => setAuthModal((prev) => ({ ...prev, mode }))}
        onClose={() => setAuthModal((prev) => ({ ...prev, open: false }))}
      />
    </div>
  );
}

export default App;
