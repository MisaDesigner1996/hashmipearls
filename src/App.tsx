import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { EditorialSections } from './components/EditorialSections';
import { HeroSplit } from './components/HeroSplit';
import {
  BagAndWishlistDrawer,
  BagItem,
  ClientLoginModal,
  ContactSalonModal,
  CreationDetailModal,
  PrivacyModal,
  StoryReaderModal,
} from './components/ModalsAndDrawers';
import { Navbar } from './components/Navbar';
import { EditorialStory, JewelleryCategory, JewelleryCreation } from './data/jewelleryData';
import { exportPresentationPdf, PdfExportProgress } from './utils/exportPresentationPdf';

const STORAGE_WISHLIST = 'al_hashimi_wishlist_v1';
const STORAGE_BAG = 'al_hashimi_bag_v1';
const STORAGE_CLIENT = 'al_hashimi_client_v1';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | JewelleryCategory>('All');
  const [selectedCreation, setSelectedCreation] = useState<JewelleryCreation | null>(null);
  const [selectedStory, setSelectedStory] = useState<EditorialStory | null>(null);
  const [drawerMode, setDrawerMode] = useState<'bag' | 'wishlist' | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [isExportingPdf, setIsExportingPdf] = useState(false);
  const [pdfProgress, setPdfProgress] = useState<PdfExportProgress | null>(null);
  const [pdfSaved, setPdfSaved] = useState(false);
  const [clientEmail, setClientEmail] = useState<string | null>(() => {
    try {
      return localStorage.getItem(STORAGE_CLIENT);
    } catch {
      return null;
    }
  });

  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_WISHLIST);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [bagItems, setBagItems] = useState<BagItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_BAG);
      return saved ? (JSON.parse(saved) as BagItem[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_WISHLIST, JSON.stringify(wishlistIds));
    } catch {
      // ignore storage quota errors
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_BAG, JSON.stringify(bagItems));
    } catch {
      // ignore storage quota errors
    }
  }, [bagItems]);

  const handleExportPdf = async () => {
    if (isExportingPdf) return;
    setIsExportingPdf(true);
    setPdfSaved(false);
    setPdfProgress(null);
    try {
      await exportPresentationPdf(setPdfProgress);
      setPdfSaved(true);
      window.setTimeout(() => setPdfSaved(false), 3000);
    } catch (error) {
      console.error('Failed to generate Presentation PDF:', error);
    } finally {
      setIsExportingPdf(false);
      setPdfProgress(null);
    }
  };

  const handleNavigate = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleToggleWishlist = (id: string) => {
    setWishlistIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleAddToBag = (creationId: string, note?: string) => {
    setBagItems((prev) => {
      const existing = prev.find((i) => i.creationId === creationId);
      if (existing) {
        return prev.map((i) =>
          i.creationId === creationId ? { ...i, quantity: i.quantity + 1 } : i,
        );
      }
      return [...prev, { creationId, quantity: 1, note }];
    });
  };

  const handleUpdateQty = (creationId: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((i) =>
          i.creationId === creationId ? { ...i, quantity: i.quantity + delta } : i,
        )
        .filter((i) => i.quantity > 0),
    );
  };

  const handleRemoveFromBag = (creationId: string) => {
    setBagItems((prev) => prev.filter((i) => i.creationId !== creationId));
  };

  const handleMoveWishlistToBag = (creationId: string) => {
    handleAddToBag(creationId, '18k Yellow Gold · Standard');
    setDrawerMode('bag');
  };

  const bagCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleLogin = (email: string) => {
    setClientEmail(email);
    try {
      localStorage.setItem(STORAGE_CLIENT, email);
    } catch {
      // ignore storage quota errors
    }
  };

  const handleLogout = () => {
    setClientEmail(null);
    try {
      localStorage.removeItem(STORAGE_CLIENT);
    } catch {
      // ignore storage quota errors
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#161514]">
        <div data-pdf-section="hero" className="relative">
          <Navbar
            wishlistCount={wishlistIds.length}
            bagCount={bagCount}
            clientEmail={clientEmail}
            onOpenWishlist={() => setDrawerMode('wishlist')}
            onOpenBag={() => setDrawerMode('bag')}
            onOpenLogin={() => setLoginOpen(true)}
            onOpenContact={() => setContactOpen(true)}
            onNavigate={handleNavigate}
          />

          <HeroSplit onExploreCollections={() => handleNavigate('collections')} />
        </div>

        <main>
          <EditorialSections
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            wishlistIds={wishlistIds}
            onToggleWishlist={handleToggleWishlist}
            onAddToBag={handleAddToBag}
            onSelectCreation={setSelectedCreation}
            onSelectStory={setSelectedStory}
            onOpenContact={() => setContactOpen(true)}
            onOpenPrivacy={() => setPrivacyOpen(true)}
            onNavigate={handleNavigate}
            onExportPdf={handleExportPdf}
            isExportingPdf={isExportingPdf}
            pdfProgress={pdfProgress}
            pdfSaved={pdfSaved}
          />
        </main>

        <CreationDetailModal
          creation={selectedCreation}
          isWishlisted={selectedCreation ? wishlistIds.includes(selectedCreation.id) : false}
          onClose={() => setSelectedCreation(null)}
          onToggleWishlist={handleToggleWishlist}
          onAddToBag={handleAddToBag}
        />

        <BagAndWishlistDrawer
          mode={drawerMode}
          bagItems={bagItems}
          wishlistIds={wishlistIds}
          onClose={() => setDrawerMode(null)}
          onSwitchMode={(nextMode) => setDrawerMode(nextMode)}
          onUpdateQty={handleUpdateQty}
          onRemoveFromBag={handleRemoveFromBag}
          onMoveWishlistToBag={handleMoveWishlistToBag}
          onToggleWishlist={handleToggleWishlist}
          onClearBag={() => setBagItems([])}
        />

        <StoryReaderModal
          story={selectedStory}
          onClose={() => setSelectedStory(null)}
          onBookViewing={() => setContactOpen(true)}
        />

        <ContactSalonModal open={contactOpen} onClose={() => setContactOpen(false)} />

        <PrivacyModal open={privacyOpen} onClose={() => setPrivacyOpen(false)} />

        <ClientLoginModal
          open={loginOpen}
          clientEmail={clientEmail}
          onClose={() => setLoginOpen(false)}
          onLogin={handleLogin}
          onLogout={handleLogout}
        />
      </div>
    </MotionConfig>
  );
}
