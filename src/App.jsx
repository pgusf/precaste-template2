import { useState } from 'react';
import Header from './components/Header';
import PageLoader from './components/PageLoader';
import HeroSection from './components/HeroSection';
import CategoryStripSection from './components/CategoryStripSection';
import EngineeringDrawings3D from './components/EngineeringDrawings3D';
import StandardsMarquee from './components/StandardsMarquee';
import PrecastProductsSection from './components/PrecastProductsSection';
import CatalogSection from './components/CatalogSection';
import CalendarFlipbookSection from './components/CalendarFlipbookSection';
import FlipbookSection from './components/FlipbookSection';
import DeviceShowcaseSection from './components/DeviceShowcaseSection';
import InfrastructureVaultShowcase from './components/InfrastructureVaultShowcase';
import ServicesSection from './components/ServicesSection';
import { ProcessWorkflow } from './components/FeaturedAndProcess';
import { BulletinsSection, KpiBanner, SpecWizard } from './components/SpecsAndBulletins';
import { ContactTerminal, FloatingDock, Footer } from './components/ContactAndFooter';
import { BulletinModal, ProductSpecModal, QuoteModal } from './components/Modals';
import { REGIONS } from './data/siteContent';

export default function App() {
  const [activeRegion, setActiveRegion] = useState(REGIONS[0]);
  const [activeCategory, setActiveCategory] = useState('catch-basins');
  const [externalSearch, setExternalSearch] = useState('');
  const [activeProduct, setActiveProduct] = useState(null);
  const [quoteState, setQuoteState] = useState({ open: false, product: null });
  const [activeBulletin, setActiveBulletin] = useState(null);

  const handleOpenQuote = (product = null) => {
    setQuoteState({ open: true, product });
  };

  const handleQuickSearch = (query) => {
    setExternalSearch(query);
    const el = document.getElementById('catalog');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#013366]">
      <PageLoader />
      <Header
        activeRegion={activeRegion}
        onSelectRegion={setActiveRegion}
        onOpenQuote={handleOpenQuote}
        onQuickSearch={handleQuickSearch}
        onSelectCategory={setActiveCategory}
      />

      <main className="flex-1 bg-white">
        <HeroSection onOpenQuote={handleOpenQuote} />
        <CategoryStripSection
          onSelectCategory={setActiveCategory}
          onViewProduct={(p) => setActiveProduct(p)}
          onOpenQuote={handleOpenQuote}
        />
        <EngineeringDrawings3D onOpenQuote={handleOpenQuote} />
        <StandardsMarquee />
        <PrecastProductsSection onViewProduct={(p) => setActiveProduct(p)} />
        <ProcessWorkflow onOpenQuote={handleOpenQuote} />
        {/*
        <InfrastructureVaultShowcase onOpenQuote={handleOpenQuote} />
        <KpiBanner />
        <DeviceShowcaseSection onOpenQuote={handleOpenQuote} />
        <div className="md:hidden">
          <CatalogSection
            activeCat={activeCategory}
            onSelectCat={setActiveCategory}
            externalQuery={externalSearch}
            onClearExternalQuery={() => setExternalSearch('')}
            onViewProduct={(p) => setActiveProduct(p)}
          />
        </div>
        <CalendarFlipbookSection onOpenQuote={handleOpenQuote} />
        <FlipbookSection
          onOpenQuote={handleOpenQuote}
          onViewProduct={(p) => setActiveProduct(p)}
        />
        <ServicesSection onOpenQuote={handleOpenQuote} />
        <SpecWizard activeRegion={activeRegion} />
        <BulletinsSection onReadBulletin={(b) => setActiveBulletin(b)} />
        <ContactTerminal />
        */}
      </main>

      <Footer />
      <FloatingDock onOpenQuote={handleOpenQuote} />

      <ProductSpecModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onRequestQuote={(p) => handleOpenQuote(p)}
      />

      <QuoteModal
        open={quoteState.open}
        initialProduct={quoteState.product}
        onClose={() => setQuoteState({ open: false, product: null })}
      />

      <BulletinModal
        bulletin={activeBulletin}
        onClose={() => setActiveBulletin(null)}
        onOpenQuote={handleOpenQuote}
      />
    </div>
  );
}
