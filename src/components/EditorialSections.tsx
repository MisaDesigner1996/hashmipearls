import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Download,
  Heart,
  LayoutGrid,
  Loader2,
  Minus,
  Plus,
  ShoppingBag,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  BRAND_ASSETS,
  COLLECTION_CATEGORIES,
  CREATIONS,
  DESIGNERS,
  EditorialStory,
  EXHIBITIONS_AND_JOURNAL,
  FAQ_ITEMS,
  INSTAGRAM_POSTS,
  JewelleryCategory,
  JewelleryCreation,
} from '../data/jewelleryData';
import type { PdfExportProgress } from '../utils/exportPresentationPdf';

const CategoryTabIcon: React.FC<{ category: 'All' | JewelleryCategory; active: boolean }> = ({
  category,
  active,
}) => {
  const strokeColor = active ? 'currentColor' : '#8E733E';

  if (category === 'All') {
    return <LayoutGrid strokeWidth={1.65} className={`h-3.5 w-3.5 shrink-0 ${active ? 'text-white' : 'text-[#8E733E]'}`} />;
  }

  if (category === 'Rings') {
    return (
      <svg
        viewBox="0 0 20 20"
        fill="none"
        stroke={strokeColor}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="h-3.5 w-3.5 shrink-0"
      >
        <circle cx="10" cy="12" r="5" />
        <path d="M7.5 6.8L10 3.5l2.5 3.3" />
        <circle cx="10" cy="5.5" r="1.3" fill={strokeColor} />
      </svg>
    );
  }

  if (category === 'Necklaces') {
    return (
      <svg
        viewBox="0 0 20 20"
        fill="none"
        stroke={strokeColor}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="h-3.5 w-3.5 shrink-0"
      >
        <path d="M4.5 4.5c0 4.5 2.5 8 5.5 8s5.5-3.5 5.5-8" />
        <circle cx="10" cy="14.7" r="2" fill={strokeColor} />
        <circle cx="6.2" cy="9.7" r="0.8" fill={strokeColor} />
        <circle cx="13.8" cy="9.7" r="0.8" fill={strokeColor} />
      </svg>
    );
  }

  if (category === 'Earrings') {
    return (
      <svg
        viewBox="0 0 20 20"
        fill="none"
        stroke={strokeColor}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="h-3.5 w-3.5 shrink-0"
      >
        <path d="M6.5 4.5v2" />
        <circle cx="6.5" cy="9" r="1.5" />
        <path d="M6.5 10.5v2" />
        <circle cx="6.5" cy="14.5" r="2" fill={strokeColor} />
        <path d="M13.5 4.5v2" />
        <circle cx="13.5" cy="9" r="1.5" />
        <path d="M13.5 10.5v2" />
        <circle cx="13.5" cy="14.5" r="2" fill={strokeColor} />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke={strokeColor}
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-3.5 w-3.5 shrink-0"
    >
      <ellipse cx="10" cy="10.5" rx="6.5" ry="4.5" />
      <circle cx="10" cy="6" r="1.3" fill={strokeColor} />
      <circle cx="5.2" cy="7.8" r="0.9" fill={strokeColor} />
      <circle cx="14.8" cy="7.8" r="0.9" fill={strokeColor} />
    </svg>
  );
};

const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;
const VIEWPORT_ONCE = { once: true, amount: 0.14 } as const;

interface CreationCardProps {
  creation: JewelleryCreation;
  isWishlisted: boolean;
  index?: number;
  className?: string;
  onSelectCreation: (creation: JewelleryCreation) => void;
  onToggleWishlist: (id: string) => void;
  onAddToBag: (id: string, note?: string) => void;
}

const CreationCard: React.FC<CreationCardProps> = ({
  creation,
  isWishlisted,
  index = 0,
  className = '',
  onSelectCreation,
  onToggleWishlist,
  onAddToBag,
}) => {
  const [justAdded, setJustAdded] = useState(false);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToBag(creation.id, '18k Yellow Gold · Standard');
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1600);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.55, delay: Math.min(index * 0.045, 0.28), ease: LUXURY_EASE }}
      className={`group flex flex-col ${className}`}
    >
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F3F1ED]">
        <button
          type="button"
          onClick={() => onSelectCreation(creation)}
          aria-label={`View ${creation.name}`}
          className="relative block h-full w-full text-left"
        >
          <img
            src={creation.image}
            alt={creation.name}
            referrerPolicy="no-referrer"
            className={`h-full w-full object-cover transition-all duration-700 ease-out group-hover:scale-[1.04] ${
              creation.secondaryImage ? 'group-hover:opacity-0' : ''
            }`}
          />
          {creation.secondaryImage && (
            <img
              src={creation.secondaryImage}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="absolute inset-0 h-full w-full object-cover opacity-0 transition-all duration-700 ease-out group-hover:scale-[1.04] group-hover:opacity-100"
            />
          )}
        </button>

        {creation.isNew && (
          <span className="pointer-events-none absolute left-3 top-3 bg-[#141414] px-2 py-0.5 text-[9px] font-medium tracking-[0.18em] text-white uppercase">
            New
          </span>
        )}

        <motion.button
          type="button"
          whileTap={{ scale: 0.84 }}
          onClick={() => onToggleWishlist(creation.id)}
          aria-label={isWishlisted ? `Remove ${creation.name} from wishlist` : `Save ${creation.name} to wishlist`}
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center bg-white/85 text-[#161514] backdrop-blur-xs transition-all duration-300 hover:bg-white"
        >
          <Heart
            className={`h-3.5 w-3.5 transition-transform duration-300 ${
              isWishlisted ? 'scale-110 fill-[#161514] text-[#161514]' : 'text-[#161514]'
            }`}
          />
        </motion.button>

        {/* Desktop Hover Add to Cart Quick-Action Bar */}
        <div
          data-pdf-hide="true"
          className={`pointer-events-none absolute inset-x-3 bottom-3 z-10 hidden transition-all duration-300 lg:block ${
            justAdded
              ? 'translate-y-0 opacity-100'
              : 'translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100'
          }`}
        >
          <button
            type="button"
            onClick={handleQuickAdd}
            className={`pointer-events-auto flex w-full items-center justify-center gap-2 py-2.5 text-[10px] font-semibold tracking-[0.18em] uppercase shadow-lg backdrop-blur-xs transition-colors ${
              justAdded
                ? 'bg-[#8E733E] text-white'
                : 'bg-[#161514]/92 text-white hover:bg-black'
            }`}
          >
            {justAdded ? (
              <Check className="h-3.5 w-3.5" />
            ) : (
              <ShoppingBag className="h-3.5 w-3.5" />
            )}
            <span>{justAdded ? 'Added to Cart' : 'Add to Cart'}</span>
          </button>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onSelectCreation(creation)}
        className="mt-3 flex flex-col text-left"
      >
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="truncate text-[12px] font-medium tracking-[0.08em] text-[#161514] uppercase group-hover:underline">
            {creation.name}
          </h3>
          <span className="shrink-0 text-[10px] tracking-[0.12em] text-[#7A746E] uppercase">
            {creation.category}
          </span>
        </div>
        <span className="tabular-nums mt-1.5 text-[15px] font-semibold tracking-[0.01em] text-[#161514] sm:text-[16px]">
          {creation.priceLabel}
        </span>
      </button>

      {/* Mobile & Tablet Direct Add to Cart Button */}
      <button
        type="button"
        onClick={handleQuickAdd}
        className={`mt-2.5 flex w-full items-center justify-center gap-1.5 border py-2 text-[10px] font-semibold tracking-[0.15em] uppercase transition-colors lg:hidden ${
          justAdded
            ? 'border-[#161514] bg-[#161514] text-white'
            : 'border-[#161514] bg-white text-[#161514] active:bg-[#161514] active:text-white'
        }`}
      >
        {justAdded ? <Check className="h-3.5 w-3.5" /> : <ShoppingBag className="h-3.5 w-3.5" />}
        <span>{justAdded ? 'Added to Cart' : 'Add to Cart'}</span>
      </button>
    </motion.article>
  );
};

interface EditorialSectionsProps {
  selectedCategory: 'All' | JewelleryCategory;
  onSelectCategory: (cat: 'All' | JewelleryCategory) => void;
  wishlistIds: string[];
  onToggleWishlist: (id: string) => void;
  onAddToBag: (id: string, note?: string) => void;
  onSelectCreation: (creation: JewelleryCreation) => void;
  onSelectStory: (story: EditorialStory) => void;
  onOpenContact: () => void;
  onOpenPrivacy: () => void;
  onNavigate: (sectionId: string) => void;
  onExportPdf: () => void;
  isExportingPdf: boolean;
  pdfProgress: PdfExportProgress | null;
  pdfSaved: boolean;
}

export const EditorialSections: React.FC<EditorialSectionsProps> = ({
  selectedCategory,
  onSelectCategory,
  wishlistIds,
  onToggleWishlist,
  onAddToBag,
  onSelectCreation,
  onSelectStory,
  onOpenContact,
  onOpenPrivacy,
  onNavigate,
  onExportPdf,
  isExportingPdf,
  pdfProgress,
  pdfSaved,
}) => {
  const [, setShowAllCollections] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);
  const [selectedIgPost, setSelectedIgPost] = useState<(typeof INSTAGRAM_POSTS)[number] | null>(
    null,
  );
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);
  const [openFooterSection, setOpenFooterSection] = useState<'house' | 'care' | null>('house');

  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);

  const filteredCreations =
    selectedCategory === 'All'
      ? CREATIONS
      : CREATIONS.filter((item) => item.category === selectedCategory);

  const updateScrollState = () => {
    const el = scrollerRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(maxScroll > 8 && el.scrollLeft < maxScroll - 8);
    setScrollProgress(maxScroll > 0 ? Math.min(1, Math.max(0, el.scrollLeft / maxScroll)) : 1);
  };

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollTo({ left: 0, behavior: 'smooth' });
    const raf = window.requestAnimationFrame(updateScrollState);
    window.addEventListener('resize', updateScrollState);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('resize', updateScrollState);
    };
  }, [selectedCategory, filteredCreations.length]);

  const handleScrollRow = (direction: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const step = Math.max(el.clientWidth * 0.78, 280);
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  // Featured creations split (2 cards in right split)
  const featuredPair = [CREATIONS[1], CREATIONS[7]];
  // Designers split (2 cards in left split)
  const designerPair = [CREATIONS[6], CREATIONS[5]];

  const journalPosts = EXHIBITIONS_AND_JOURNAL.filter((s) => s.kind === 'journal');

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterSubscribed(true);
    setNewsletterEmail('');
  };

  return (
    <>
      {/* SECTION 3: DISCOVER OUR COLLECTIONS (Single-Row Horizontal Scroller) */}
      <section id="collections" data-pdf-section="collections" className="mx-auto max-w-[1440px] px-4 py-12 sm:px-5 sm:py-16 lg:px-10 lg:py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.75, ease: LUXURY_EASE }}
          className="flex flex-col justify-between gap-5 border-b border-[#E5E2DC] pb-5 sm:gap-6 sm:pb-6 md:flex-row md:items-end"
        >
          <div className="max-w-xl">
            <h2 className="font-editorial text-[26px] leading-[1.16] font-normal text-[#161514] sm:text-[34px]">
              Discover the World of Al Hashimi
            </h2>
            <p className="mt-2 text-[13px] leading-[1.6] text-[#6B6560] sm:text-[14px]">
              Explore an exceptional selection of fine jewellery, where precious gemstones, refined
              details and artistic craftsmanship come together.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter jewellery by category"
            className="no-scrollbar flex w-full max-w-full flex-nowrap items-center gap-1 overflow-x-auto rounded-full border border-[#E5E2DC] bg-[#FAF9F6] p-1.5 self-start shadow-[0_1px_2px_rgba(22,21,20,0.03)] md:w-auto md:self-end"
          >
            {(['All', 'Rings', 'Necklaces', 'Earrings', 'Bracelets'] as const).map((cat) => {
              const isActive = selectedCategory === cat;
              const count =
                cat === 'All'
                  ? CREATIONS.length
                  : CREATIONS.filter((item) => item.category === cat).length;

              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    onSelectCategory(cat);
                    setShowAllCollections(false);
                  }}
                  className={`relative flex items-center gap-2 rounded-full px-3.5 py-2 text-[10px] font-medium tracking-[0.14em] uppercase transition-colors duration-200 whitespace-nowrap sm:px-4 ${
                    isActive
                      ? 'text-white'
                      : 'text-[#5C5752] hover:bg-white/80 hover:text-[#161514]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="collection-category-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-full bg-[#161514] shadow-xs"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    <CategoryTabIcon category={cat} active={isActive} />
                    <span>{cat}</span>
                    <span
                      className={`tabular-nums text-[9px] font-normal ${
                        isActive ? 'text-white/70' : 'text-[#8E733E]'
                      }`}
                    >
                      {count}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>

        <div className="relative mt-8">
          <div
            ref={scrollerRef}
            onScroll={updateScrollState}
            className="editorial-scrollbar flex flex-nowrap gap-5 overflow-x-auto overflow-y-hidden scroll-smooth snap-x snap-mandatory pt-1 pb-4 lg:pb-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredCreations.map((creation, idx) => (
                <CreationCard
                  key={creation.id}
                  creation={creation}
                  index={idx}
                  isWishlisted={wishlistIds.includes(creation.id)}
                  onSelectCreation={onSelectCreation}
                  onToggleWishlist={onToggleWishlist}
                  onAddToBag={onAddToBag}
                  className="w-[72vw] shrink-0 snap-start sm:w-[46%] md:w-[31.5%] lg:w-[calc(25%-15px)]"
                />
              ))}
            </AnimatePresence>
          </div>

          {/* Horizontal Scroller Controls & Progress */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 sm:mt-5">
            <div className="flex items-center gap-4">
              <span className="tabular-nums text-[10px] font-medium tracking-[0.18em] text-[#7A746E] uppercase">
                {filteredCreations.length} {filteredCreations.length === 1 ? 'Creation' : 'Creations'}
              </span>
              <div className="h-[2px] w-24 overflow-hidden bg-[#ECE8E1] sm:w-32">
                <motion.div
                  animate={{ scaleX: Math.max(0.22, scrollProgress) }}
                  transition={{ duration: 0.25, ease: LUXURY_EASE }}
                  className="h-full w-full origin-left bg-[#161514]"
                />
              </div>
              {selectedCategory !== 'All' && (
                <button
                  type="button"
                  onClick={() => onSelectCategory('All')}
                  className="text-[10px] font-medium tracking-[0.16em] text-[#161514] uppercase underline underline-offset-4 transition-opacity hover:opacity-70"
                >
                  View All ({CREATIONS.length})
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleScrollRow(-1)}
                disabled={!canScrollLeft}
                aria-label="Scroll creations left"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D8D4CC] bg-white text-[#161514] transition-all duration-200 hover:border-[#161514] hover:bg-[#161514] hover:text-white disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-[#D8D4CC] disabled:hover:bg-white disabled:hover:text-[#161514]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => handleScrollRow(1)}
                disabled={!canScrollRight}
                aria-label="Scroll creations right"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D8D4CC] bg-white text-[#161514] transition-all duration-200 hover:border-[#161514] hover:bg-[#161514] hover:text-white disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-[#D8D4CC] disabled:hover:bg-white disabled:hover:text-[#161514]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: HIGH JEWELLERY (Reference Split 1: Large Typographic Hierarchy Left + Tall Portrait Right) */}
      <section
        id="high-jewellery"
        data-pdf-section="high-jewellery"
        className="mx-auto grid max-w-[1440px] grid-cols-1 items-stretch lg:grid-cols-2"
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.85, ease: LUXURY_EASE }}
          className="flex flex-col justify-between bg-white px-5 py-10 sm:px-12 sm:py-14 lg:px-16 lg:py-20"
        >
          <div className="pt-2 sm:pt-4">
            <h2 className="font-editorial text-[36px] leading-[1.08] font-normal text-[#161514] sm:text-[54px] xl:text-[62px]">
              High Jewellery
              <br />
              Natural Pearls
              <br />
              Rare Gemstones
            </h2>
          </div>

          <div className="mt-8 max-w-md pt-4 sm:mt-12 sm:pt-8">
            <p className="text-[10px] font-medium tracking-[0.2em] text-[#7A746E] uppercase">
              A Celebration of Extraordinary Beauty
            </p>
            <p className="mt-3 text-[15px] leading-[1.65] text-[#161514] sm:text-[17px]">
              Discover exceptional high jewellery creations defined by rare gemstones, artistic
              expression and remarkable attention to detail.
            </p>
            <button
              type="button"
              onClick={() => onSelectCreation(CREATIONS[0])}
              className="mt-5 inline-block text-[11px] font-medium tracking-[0.18em] text-[#161514] uppercase underline underline-offset-4 transition-opacity hover:opacity-70 sm:mt-6"
            >
              Explore High Jewellery
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0.8, scale: 1.04 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 1.05, ease: LUXURY_EASE }}
          className="relative min-h-[340px] overflow-hidden bg-[#1A1A1A] sm:min-h-[480px] lg:min-h-[680px]"
        >
          <img
            src={BRAND_ASSETS.highJewelleryBust}
            alt="Zumorrod natural pearl and carved emerald high jewellery tassel necklace"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover transition-transform duration-1000 ease-out hover:scale-[1.02]"
          />
        </motion.div>
      </section>

      {/* SECTION 5: FEATURED CREATIONS (Reference Split 2: Left Full Lifestyle Image + Right 2-Up Product Cards & Text) */}
      <section data-pdf-section="featured" className="mx-auto grid max-w-[1440px] grid-cols-1 items-stretch lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0.8, scale: 1.04 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 1.05, ease: LUXURY_EASE }}
          className="relative min-h-[360px] overflow-hidden bg-[#F3F1ED] sm:min-h-[520px] lg:min-h-[760px]"
        >
          <img
            src={BRAND_ASSETS.featuredLifestyle}
            alt="Model wearing multi-strand natural pearl and emerald lariat necklace"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover transition-transform duration-1000 ease-out hover:scale-[1.02]"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.85, ease: LUXURY_EASE }}
          className="flex flex-col justify-between bg-white px-4 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-16"
        >
          <div className="no-scrollbar flex flex-nowrap gap-4 overflow-x-auto overflow-y-hidden scroll-smooth snap-x snap-mandatory pt-1 pb-2 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:pt-0 sm:pb-0">
            {featuredPair.map((creation, idx) => (
              <CreationCard
                key={creation.id}
                creation={creation}
                index={idx}
                isWishlisted={wishlistIds.includes(creation.id)}
                onSelectCreation={onSelectCreation}
                onToggleWishlist={onToggleWishlist}
                onAddToBag={onAddToBag}
                className="w-[72vw] shrink-0 snap-start sm:w-auto"
              />
            ))}
          </div>

          <div className="mt-8 max-w-md pt-2 sm:mt-12 sm:pt-4">
            <h2 className="font-editorial text-[26px] leading-[1.16] font-normal text-[#161514] sm:text-[34px]">
              Jewellery Beyond Imagination
            </h2>
            <p className="mt-2.5 text-[13px] leading-[1.65] text-[#5C5752] sm:mt-3">
              Explore distinctive creations that capture elegance, individuality and the beauty of
              exceptional design.
            </p>
            <button
              type="button"
              onClick={() => {
                setShowAllCollections(true);
                onSelectCategory('All');
                onNavigate('collections');
              }}
              className="mt-5 inline-block text-[11px] font-medium tracking-[0.18em] text-[#161514] uppercase underline underline-offset-4 transition-opacity hover:opacity-70 sm:mt-6"
            >
              Discover More
            </button>
          </div>
        </motion.div>
      </section>

      {/* SECTION 7: DESIGNERS & COLLABORATIONS (Reference Split 3: Left 2-Up Cards & Text + Right Tall Lifestyle Photo) */}
      <section
        id="designers"
        data-pdf-section="designers"
        className="mx-auto grid max-w-[1440px] grid-cols-1 items-stretch lg:grid-cols-2"
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.85, ease: LUXURY_EASE }}
          className="order-2 flex flex-col justify-between bg-white px-4 py-10 sm:px-10 sm:py-12 lg:order-1 lg:px-14 lg:py-16"
        >
          <div className="no-scrollbar flex flex-nowrap gap-4 overflow-x-auto overflow-y-hidden scroll-smooth snap-x snap-mandatory pt-1 pb-2 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:pt-0 sm:pb-0">
            {designerPair.map((creation, idx) => (
              <CreationCard
                key={creation.id}
                creation={creation}
                index={idx}
                isWishlisted={wishlistIds.includes(creation.id)}
                onSelectCreation={onSelectCreation}
                onToggleWishlist={onToggleWishlist}
                onAddToBag={onAddToBag}
                className="w-[72vw] shrink-0 snap-start sm:w-auto"
              />
            ))}
          </div>

          <div className="mt-8 max-w-md pt-2 sm:mt-12 sm:pt-4">
            <h2 className="font-editorial text-[26px] leading-[1.16] font-normal text-[#161514] sm:text-[34px]">
              Inspired by Creative Excellence
            </h2>
            <p className="mt-2.5 text-[13px] leading-[1.65] text-[#5C5752] sm:mt-3">
              Discover remarkable jewellery designs and creative collaborations that bring together
              artistic vision, individuality and exceptional craftsmanship.
            </p>

            {/* Designer attributions */}
            <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-[10px] tracking-[0.12em] text-[#7A746E] uppercase sm:mt-5 sm:gap-x-5 sm:text-[11px]">
              {DESIGNERS.map((d, idx) => (
                <React.Fragment key={d.id}>
                  <span>{d.name}</span>
                  {idx < DESIGNERS.length - 1 && <span aria-hidden="true">·</span>}
                </React.Fragment>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onSelectStory(EXHIBITIONS_AND_JOURNAL[0])}
              className="mt-5 inline-block text-[11px] font-medium tracking-[0.18em] text-[#161514] uppercase underline underline-offset-4 transition-opacity hover:opacity-70 sm:mt-6"
            >
              Meet the Designers
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0.8, scale: 1.04 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 1.05, ease: LUXURY_EASE }}
          className="order-1 relative min-h-[360px] overflow-hidden bg-[#F3F1ED] sm:min-h-[520px] lg:order-2 lg:min-h-[760px]"
        >
          <img
            src={BRAND_ASSETS.designersLifestyle}
            alt="Hands styled with emerald and diamond rings and hand-chains from Privé Fine Jewellery"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover transition-transform duration-1000 ease-out hover:scale-[1.02]"
          />
        </motion.div>
      </section>

      {/* SECTION 6: BRAND STORY (Reference Split 4: Left Macro Craftsmanship Photo + Right Centered Editorial Manifesto) */}
      <section
        id="our-story"
        data-pdf-section="our-story"
        className="mx-auto grid max-w-[1440px] grid-cols-1 items-stretch border-b border-[#E5E2DC] lg:grid-cols-2"
      >
        <motion.div
          initial={{ opacity: 0.8, scale: 1.04 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 1.05, ease: LUXURY_EASE }}
          className="relative min-h-[320px] overflow-hidden bg-[#241C16] sm:min-h-[440px] lg:min-h-[620px]"
        >
          <img
            src={BRAND_ASSETS.craftsmanshipMacro}
            alt="Macro detail of hand-set emeralds, rubies, diamonds and Bahraini natural pearls"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover transition-transform duration-1000 ease-out hover:scale-[1.02]"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.85, ease: LUXURY_EASE }}
          className="flex flex-col items-center justify-center bg-white px-6 py-12 text-center sm:px-14 sm:py-16 lg:px-20"
        >
          <p className="text-[10px] font-medium tracking-[0.22em] text-[#7A746E] uppercase">
            Our Heritage &amp; Craft
          </p>
          <h2 className="font-editorial mt-3 max-w-md text-[26px] leading-[1.16] font-normal text-[#161514] sm:mt-4 sm:text-[34px]">
            The World of Al Hashimi Pearls
          </h2>
          <p className="mt-4 max-w-md text-[14px] leading-[1.65] text-[#4C4742] sm:mt-5 sm:text-[15px]">
            A passion for exceptional jewellery, inspired by beauty, creativity and the timeless art
            of fine craftsmanship.
          </p>
          <button
            type="button"
            onClick={() => onSelectStory(EXHIBITIONS_AND_JOURNAL[2])}
            className="mt-7 border border-[#161514] px-7 py-3 text-[11px] font-medium tracking-[0.18em] text-[#161514] uppercase transition-colors duration-300 hover:bg-[#161514] hover:text-white sm:mt-8"
          >
            Discover Our Story
          </button>
        </motion.div>
      </section>

      {/* SECTION 3B: COLLECTION CATEGORIES PORTRAIT STRIP (Horizontal Scroller on Mobile, 4-Column on Desktop) */}
      <section data-pdf-section="categories" className="mx-auto max-w-[1440px] px-4 py-12 sm:px-5 sm:py-16 lg:px-10 lg:py-20">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.75, ease: LUXURY_EASE }}
          className="mb-6 flex items-baseline justify-between sm:mb-8"
        >
          <h2 className="font-editorial whitespace-nowrap text-[26px] font-normal text-[#161514] sm:text-[34px]">
            Our collections
          </h2>
        </motion.div>

        <div className="no-scrollbar flex flex-nowrap gap-3.5 overflow-x-auto overflow-y-hidden scroll-smooth snap-x snap-mandatory pt-1 pb-2 sm:gap-4 lg:grid lg:grid-cols-4 lg:gap-5 lg:overflow-visible lg:pt-0 lg:pb-0">
          {COLLECTION_CATEGORIES.map((item, idx) => (
            <motion.button
              key={item.category}
              type="button"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.75, delay: idx * 0.08, ease: LUXURY_EASE }}
              whileHover={{ y: -3 }}
              onClick={() => {
                onSelectCategory(item.category);
                setShowAllCollections(true);
                onNavigate('collections');
              }}
              className="group relative aspect-[3/4] w-[66vw] shrink-0 snap-start overflow-hidden bg-[#1D1B1A] text-left sm:w-[42vw] md:w-[31vw] lg:w-auto"
            >
              <img
                src={item.image}
                alt={`${item.title} collection at Al Hashimi Pearls`}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/30 transition-opacity duration-500 group-hover:opacity-90"
              />
              <span className="absolute inset-x-0 top-5 text-center text-[10px] font-medium tracking-[0.22em] text-white/90 uppercase">
                Collection
              </span>
              <div className="absolute inset-x-0 bottom-6 px-4 text-center text-white transition-transform duration-500 ease-out group-hover:-translate-y-1">
                <span className="font-editorial block text-[22px] leading-none font-normal">
                  {item.title}
                </span>
                <span className="mt-1.5 block text-[11px] font-light text-white/80">
                  {item.subtitle}
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      {/* SECTION 9: EDITORIAL JOURNAL */}
      <section id="journal" data-pdf-section="journal" className="border-t border-[#E5E2DC] bg-[#FAF9F6] py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-5 lg:px-10">
          {/* Editorial Journal */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.75, ease: LUXURY_EASE }}
            className="flex flex-col justify-between gap-4 border-b border-[#E5E2DC] pb-5 sm:pb-6 md:flex-row md:items-end"
          >
            <div className="max-w-xl">
              <p className="text-[10px] font-medium tracking-[0.2em] text-[#7A746E] uppercase">
                Editorial Journal
              </p>
              <h2 className="font-editorial mt-2 text-[26px] leading-[1.16] font-normal text-[#161514] sm:text-[34px]">
                The Jewellery Edit
              </h2>
              <p className="mt-2 text-[13px] leading-[1.6] text-[#6B6560] sm:text-[14px]">
                Discover stories, trends, inspirations and insights celebrating the art and beauty
                of fine jewellery.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onSelectStory(journalPosts[0])}
              className="self-start text-[11px] font-medium tracking-[0.16em] text-[#161514] uppercase underline underline-offset-4 transition-opacity hover:opacity-70 md:self-end"
            >
              Explore the Journal
            </button>
          </motion.div>

          <div className="no-scrollbar mt-8 flex flex-nowrap gap-5 overflow-x-auto overflow-y-hidden scroll-smooth snap-x snap-mandatory pt-1 pb-2 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:pt-0 md:pb-0">
            {journalPosts.map((article, idx) => (
              <motion.article
                key={article.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.75, delay: idx * 0.09, ease: LUXURY_EASE }}
                className="group flex w-[78vw] shrink-0 snap-start flex-col sm:w-[56vw] md:w-auto"
              >
                <button
                  type="button"
                  onClick={() => onSelectStory(article)}
                  className="aspect-[4/3] w-full overflow-hidden bg-[#F3F1ED] text-left"
                >
                  <img
                    src={article.image}
                    alt={article.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </button>
                <div className="mt-4 flex items-center gap-2 text-[11px] text-[#7A746E]">
                  <span className="uppercase tracking-[0.14em]">{article.kicker}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.date}</span>
                  {article.readTime && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </>
                  )}
                </div>
                <h3 className="font-editorial mt-2 text-[22px] leading-[1.2] font-normal text-[#161514] sm:text-[23px]">
                  <button
                    type="button"
                    onClick={() => onSelectStory(article)}
                    className="text-left hover:underline"
                  >
                    {article.title}
                  </button>
                </h3>
                <p className="mt-2 text-[13px] leading-[1.6] text-[#5C5752]">{article.excerpt}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10: INSTAGRAM GALLERY + CENTERED FOLLOW BOX (Matching Reference Social Box) */}
      <section data-pdf-section="gallery" className="mx-auto max-w-[1440px] px-4 py-12 sm:px-5 sm:py-16 lg:px-10 lg:py-20">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.75, ease: LUXURY_EASE }}
          className="mx-auto max-w-xl text-center"
        >
          <h2 className="font-editorial text-[26px] leading-[1.16] font-normal text-[#161514] sm:text-[34px]">
            A Glimpse Into Our World
          </h2>
          <p className="mt-2 text-[13px] leading-[1.6] text-[#6B6560] sm:text-[14px]">
            Follow Al Hashimi Pearls for exclusive creations, jewellery inspirations and memorable
            moments.
          </p>
        </motion.div>

        <div className="no-scrollbar mt-8 flex flex-nowrap gap-3 overflow-x-auto overflow-y-hidden scroll-smooth snap-x snap-mandatory pt-1 pb-2 sm:mt-9 sm:grid sm:grid-cols-3 sm:overflow-visible sm:pt-0 sm:pb-0 lg:grid-cols-6">
          {INSTAGRAM_POSTS.map((post, idx) => (
            <motion.button
              key={post.id}
              type="button"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.65, delay: idx * 0.05, ease: LUXURY_EASE }}
              onClick={() => setSelectedIgPost(post)}
              className="group relative aspect-square w-[54vw] shrink-0 snap-start overflow-hidden bg-[#F3F1ED] text-left sm:w-auto"
            >
              <img
                src={post.image}
                alt={post.caption}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-end bg-black/0 p-3 opacity-0 transition-all duration-300 group-hover:bg-black/45 group-hover:opacity-100">
                <p className="line-clamp-2 text-[10px] leading-[1.4] text-white">{post.caption}</p>
              </div>
            </motion.button>
          ))}
        </div>

        <AnimatePresence>
          {selectedIgPost && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: LUXURY_EASE }}
              className="mt-6 flex flex-col items-center justify-between gap-4 border border-[#E5E2DC] bg-[#FAF9F6] p-4 sm:flex-row"
            >
              <div className="flex items-center gap-4">
                <img
                  src={selectedIgPost.image}
                  alt={selectedIgPost.caption}
                  referrerPolicy="no-referrer"
                  className="h-14 w-14 object-cover"
                />
                <p className="text-[13px] text-[#161514]">{selectedIgPost.caption}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedIgPost(null)}
                className="shrink-0 text-[10px] font-medium tracking-[0.16em] text-[#7A746E] uppercase hover:text-[#161514]"
              >
                Close Preview
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* SECTION 10B: FREQUENTLY ASKED QUESTIONS */}
      <section id="faq" data-pdf-section="faq" className="border-t border-[#E5E2DC] bg-[#FAF9F6] py-12 sm:py-16 lg:py-20">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-8 px-4 sm:gap-12 sm:px-5 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-4">
            <p className="text-[10px] font-medium tracking-[0.2em] text-[#7A746E] uppercase">
              Client Guidance
            </p>
            <h2 className="font-editorial mt-2 text-[26px] leading-[1.16] font-normal text-[#161514] sm:text-[34px]">
              Frequently Asked Questions
            </h2>
            <p className="mt-3 text-[13px] leading-[1.65] text-[#5C5752]">
              Essential details on natural Bahraini pearl certification, bespoke commissions,
              private salon appointments, and lifelong care.
            </p>
            <button
              type="button"
              onClick={onOpenContact}
              className="mt-5 border border-[#161514] px-6 py-3 text-[11px] font-medium tracking-[0.18em] text-[#161514] uppercase transition-colors hover:bg-[#161514] hover:text-white sm:mt-6"
            >
              Ask Our Specialists
            </button>
          </div>

          <div className="divide-y divide-[#E5E2DC] border-y border-[#E5E2DC] lg:col-span-8">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id} className="bg-transparent">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                    className="flex w-full items-center justify-between gap-4 py-4 text-left sm:gap-6 sm:py-5"
                  >
                    <span className="text-[15px] leading-[1.4] font-medium text-[#161514] sm:text-[17px]">
                      {item.question}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.35, ease: LUXURY_EASE }}
                      className="flex h-8 w-8 shrink-0 items-center justify-center text-[#161514]"
                    >
                      {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.38, ease: LUXURY_EASE }}
                        className="overflow-hidden"
                      >
                        <div className="pb-5 pr-4 text-[13px] leading-[1.7] text-[#5C5752] sm:pb-6 sm:pr-10">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 11: GIANT EDITORIAL WORDMARK & FOOTER (100% Reference Structure) */}
      <footer data-pdf-section="footer" className="border-t border-[#E5E2DC] bg-white pt-10">
        {/* Giant Full-Width Serif Wordmark with Live Video Knockout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.85, ease: LUXURY_EASE }}
          className="mx-auto max-w-[1440px] px-4 sm:px-8"
        >
          <div className="relative isolate overflow-hidden bg-white">
            <img
              src={BRAND_ASSETS.heroVideoPoster}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-[2px] h-[calc(100%-4px)] w-[calc(100%-4px)] object-cover object-center"
            />
            <video
              poster={BRAND_ASSETS.heroVideoPoster}
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              aria-hidden="true"
              className="pointer-events-none absolute inset-[2px] h-[calc(100%-4px)] w-[calc(100%-4px)] object-cover object-center"
            >
              <source src={BRAND_ASSETS.wordmarkVideo} type="video/mp4" />
            </video>
            <div className="relative z-10 bg-white py-2 mix-blend-screen">
              <p
                aria-hidden="true"
                className="font-editorial select-none text-center text-[13.5vw] leading-[0.95] font-semibold tracking-[-0.02em] text-black xl:text-[184px]"
              >
                Al Hashimi
              </p>
            </div>
          </div>
        </motion.div>

        <div className="mx-auto mt-10 grid max-w-[1440px] grid-cols-1 gap-8 px-4 pb-8 sm:mt-14 sm:gap-12 sm:px-5 sm:pb-10 md:grid-cols-12 lg:px-10">
          {/* Brand Summary + Newsletter */}
          <div className="md:col-span-6 lg:col-span-5">
            <div className="flex items-center gap-4">
              <img
                src={BRAND_ASSETS.transparentLogo}
                alt="Hashimi Bahrain"
                referrerPolicy="no-referrer"
                className="h-14 w-auto shrink-0 object-contain invert sm:h-16"
              />
              <div>
                <h2 className="font-editorial text-[22px] font-normal text-[#161514] sm:text-[24px]">
                  Al Hashimi Pearls
                </h2>
                <p className="text-[12px] text-[#6B6560]">
                  Celebrating the beauty of fine jewellery, extraordinary gemstones and timeless
                  elegance.
                </p>
              </div>
            </div>

            <div className="mt-7 max-w-md border-t border-[#E5E2DC] pt-6 sm:mt-8">
              <h3 className="font-editorial text-[22px] font-normal text-[#161514]">
                Stay Inspired
              </h3>
              <p className="mt-1.5 text-[12px] leading-[1.6] text-[#6B6560]">
                Subscribe to discover our latest collections, exclusive updates and inspiration from
                the world of fine jewellery.
              </p>

              {newsletterSubscribed ? (
                <div className="mt-4 flex items-center gap-2 border border-[#D8D4CC] bg-[#FAF9F6] px-4 py-3 text-[12px] text-[#161514]">
                  <Check className="h-4 w-4 text-[#8E733E]" />
                  <span>Thank you for subscribing to the Al Hashimi Pearls Journal.</span>
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} className="mt-4 flex flex-col gap-2 sm:flex-row sm:gap-0">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="w-full border border-[#D8D4CC] bg-white px-4 py-2.5 text-[12px] text-[#161514] placeholder:text-[#9B948D] focus:border-[#161514] focus:outline-none sm:border-r-0"
                  />
                  <button
                    type="submit"
                    className="whitespace-nowrap shrink-0 bg-[#161514] px-5 py-3 text-[10px] font-medium tracking-[0.18em] text-white uppercase transition-colors hover:bg-[#2E2B28] sm:py-2.5"
                  >
                    Subscribe
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Spacer */}
          <div className="hidden lg:col-span-2 lg:block" />

          {/* Mobile +/- Accordion Navigation */}
          <div className="divide-y divide-[#E5E2DC] border-y border-[#E5E2DC] md:hidden">
            {/* House Accordion */}
            <div>
              <button
                type="button"
                aria-expanded={openFooterSection === 'house'}
                onClick={() =>
                  setOpenFooterSection((prev) => (prev === 'house' ? null : 'house'))
                }
                className="flex w-full items-center justify-between py-4 text-left"
              >
                <span className="font-editorial text-[22px] font-normal text-[#161514]">House</span>
                <motion.span
                  animate={{ rotate: openFooterSection === 'house' ? 180 : 0 }}
                  transition={{ duration: 0.3, ease: LUXURY_EASE }}
                  className="flex h-7 w-7 items-center justify-center text-[#161514]"
                >
                  {openFooterSection === 'house' ? (
                    <Minus className="h-4 w-4" />
                  ) : (
                    <Plus className="h-4 w-4" />
                  )}
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {openFooterSection === 'house' && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: LUXURY_EASE }}
                    className="overflow-hidden"
                  >
                    <ul className="space-y-3 pb-5 text-[11px] font-medium tracking-[0.16em] text-[#5C5752] uppercase">
                      <li>
                        <button
                          type="button"
                          onClick={() => onNavigate('our-story')}
                          className="hover:text-[#161514]"
                        >
                          About Us
                        </button>
                      </li>
                      <li>
                        <button
                          type="button"
                          onClick={() => onNavigate('collections')}
                          className="hover:text-[#161514]"
                        >
                          Collections
                        </button>
                      </li>
                      <li>
                        <button
                          type="button"
                          onClick={() => onNavigate('high-jewellery')}
                          className="hover:text-[#161514]"
                        >
                          High Jewellery
                        </button>
                      </li>
                      <li>
                        <button
                          type="button"
                          onClick={() => onNavigate('designers')}
                          className="hover:text-[#161514]"
                        >
                          Designers
                        </button>
                      </li>
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Client Care Accordion */}
            <div>
              <button
                type="button"
                aria-expanded={openFooterSection === 'care'}
                onClick={() =>
                  setOpenFooterSection((prev) => (prev === 'care' ? null : 'care'))
                }
                className="flex w-full items-center justify-between py-4 text-left"
              >
                <span className="font-editorial text-[22px] font-normal text-[#161514]">
                  Client Care
                </span>
                <motion.span
                  animate={{ rotate: openFooterSection === 'care' ? 180 : 0 }}
                  transition={{ duration: 0.3, ease: LUXURY_EASE }}
                  className="flex h-7 w-7 items-center justify-center text-[#161514]"
                >
                  {openFooterSection === 'care' ? (
                    <Minus className="h-4 w-4" />
                  ) : (
                    <Plus className="h-4 w-4" />
                  )}
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {openFooterSection === 'care' && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: LUXURY_EASE }}
                    className="overflow-hidden"
                  >
                    <ul className="space-y-3 pb-5 text-[11px] font-medium tracking-[0.16em] text-[#5C5752] uppercase">
                      <li>
                        <button
                          type="button"
                          onClick={() => onNavigate('journal')}
                          className="hover:text-[#161514]"
                        >
                          Journal
                        </button>
                      </li>
                      <li>
                        <button
                          type="button"
                          onClick={onOpenContact}
                          className="hover:text-[#161514]"
                        >
                          Contact Us
                        </button>
                      </li>
                      <li>
                        <button
                          type="button"
                          onClick={onOpenPrivacy}
                          className="hover:text-[#161514]"
                        >
                          Privacy Policy
                        </button>
                      </li>
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Desktop Footer Navigation Columns + Private Salon Card */}
          <div className="md:col-span-6 lg:col-span-5 md:flex md:flex-col md:justify-between">
            <div className="hidden md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="font-editorial text-[22px] font-normal text-[#161514]">House</h3>
                <ul className="mt-4 space-y-2.5 text-[11px] font-medium tracking-[0.16em] text-[#5C5752] uppercase">
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigate('our-story')}
                      className="hover:text-[#161514]"
                    >
                      About Us
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigate('collections')}
                      className="hover:text-[#161514]"
                    >
                      Collections
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigate('high-jewellery')}
                      className="hover:text-[#161514]"
                    >
                      High Jewellery
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigate('designers')}
                      className="hover:text-[#161514]"
                    >
                      Designers
                    </button>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-editorial text-[22px] font-normal text-[#161514]">Client Care</h3>
                <ul className="mt-4 space-y-2.5 text-[11px] font-medium tracking-[0.16em] text-[#5C5752] uppercase">
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigate('journal')}
                      className="hover:text-[#161514]"
                    >
                      Journal
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={onOpenContact}
                      className="hover:text-[#161514]"
                    >
                      Contact Us
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={onOpenPrivacy}
                      className="hover:text-[#161514]"
                    >
                      Privacy Policy
                    </button>
                  </li>
                </ul>
              </div>
            </div>

            {/* Legal, Licensing & Privacy Disclosure */}
            <div className="mt-2 space-y-2.5 border-t border-[#E5E2DC] pt-6 text-[11.5px] leading-[1.65] text-[#6B6560] md:mt-8">
              <p>
                © 2026 Al Hashimi Pearls W.L.L. All rights reserved. Registered in the Kingdom of
                Bahrain &amp; serving private collectors in Dubai, UAE (Department of Economy and
                Tourism · Trade Compliance).
              </p>
              <p>
                Al Hashimi Pearls is an independent private jewellery house offering natural Bahraini
                pearls, rare gemstones, and bespoke commissions. We are a private company and not a
                government entity. All official pearl provenance and gemological certificates are
                issued directly by accredited independent laboratories.
              </p>
              <p>
                We value your privacy: we never sell your personal data. Al Hashimi Pearls operates
                independently and is not affiliated with any UAE or Bahrain government entity.
              </p>
            </div>
          </div>
        </div>

        {/* Accepted GCC & International Payment Methods */}
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-center gap-2.5 px-4 pb-6 sm:justify-start sm:gap-3 sm:px-5 lg:px-10">
          {/* VISA */}
          <span
            aria-label="Visa"
            className="inline-flex h-10 w-[72px] items-center justify-center rounded-md border border-[#E5E2DC] bg-white px-2 shadow-[0_1px_2px_rgba(22,21,20,0.04)]"
          >
            <svg viewBox="0 0 64 22" className="h-4 w-12" aria-hidden="true">
              <path d="M5 4h9.5l-1 3H6.5L5 4z" fill="#F7B600" />
              <text
                x="32"
                y="17"
                textAnchor="middle"
                fill="#1A1F71"
                fontFamily="Arial, Helvetica, sans-serif"
                fontWeight="800"
                fontStyle="italic"
                fontSize="17"
                letterSpacing="0.5"
              >
                VISA
              </text>
            </svg>
          </span>

          {/* Mastercard */}
          <span
            aria-label="Mastercard"
            className="inline-flex h-10 w-[72px] flex-col items-center justify-center rounded-md border border-[#E5E2DC] bg-white px-2 shadow-[0_1px_2px_rgba(22,21,20,0.04)]"
          >
            <svg viewBox="0 0 46 28" className="h-7 w-11" aria-hidden="true">
              <circle cx="17" cy="11" r="8" fill="#EB001B" />
              <circle cx="29" cy="11" r="8" fill="#F79E1B" fillOpacity="0.92" />
              <path d="M23 4.8a8 8 0 0 1 0 12.4 8 8 0 0 1 0-12.4z" fill="#FF5F00" />
              <text
                x="23"
                y="26"
                textAnchor="middle"
                fill="#161514"
                fontFamily="Arial, Helvetica, sans-serif"
                fontWeight="600"
                fontSize="6.4"
              >
                mastercard
              </text>
            </svg>
          </span>

          {/* Benefit */}
          <span
            aria-label="Benefit"
            className="inline-flex h-10 w-[72px] flex-col items-center justify-center rounded-md border border-[#E5E2DC] bg-white px-2 shadow-[0_1px_2px_rgba(22,21,20,0.04)]"
          >
            <svg viewBox="0 0 44 28" className="h-7 w-10" aria-hidden="true">
              <text
                x="22"
                y="17"
                textAnchor="middle"
                fill="#E35252"
                fontFamily="Arial, Helvetica, sans-serif"
                fontWeight="800"
                fontSize="16"
              >
                B
              </text>
              <text
                x="22"
                y="26"
                textAnchor="middle"
                fill="#6B6560"
                fontFamily="Arial, Helvetica, sans-serif"
                fontWeight="600"
                fontSize="6.5"
              >
                benefit
              </text>
            </svg>
          </span>

          {/* Knet */}
          <span
            aria-label="Knet"
            className="inline-flex h-10 w-[72px] items-center justify-center rounded-md border border-[#E5E2DC] bg-white px-2 shadow-[0_1px_2px_rgba(22,21,20,0.04)]"
          >
            <svg viewBox="0 0 44 26" className="h-6 w-10" aria-hidden="true">
              <rect x="2" y="1" width="40" height="24" rx="2.5" fill="#0057A8" />
              <text
                x="22"
                y="6"
                textAnchor="middle"
                fill="#FFFFFF"
                fontFamily="Arial, Helvetica, sans-serif"
                fontWeight="700"
                fontSize="4.2"
                letterSpacing="0.6"
              >
                KNET
              </text>
              <rect x="6" y="7.5" width="32" height="11" rx="1" fill="#FFD100" />
              <text
                x="22"
                y="16"
                textAnchor="middle"
                fill="#161514"
                fontFamily="Arial, Helvetica, sans-serif"
                fontWeight="800"
                fontSize="9"
              >
                K
              </text>
              <text
                x="22"
                y="23"
                textAnchor="middle"
                fill="#FFFFFF"
                fontFamily="Arial, Helvetica, sans-serif"
                fontWeight="700"
                fontSize="4"
                letterSpacing="0.5"
              >
                KNET
              </text>
            </svg>
          </span>

          {/* mada */}
          <span
            aria-label="mada"
            className="inline-flex h-10 w-[72px] items-center justify-center rounded-md border border-[#E5E2DC] bg-white px-2 shadow-[0_1px_2px_rgba(22,21,20,0.04)]"
          >
            <svg viewBox="0 0 56 22" className="h-5 w-13" aria-hidden="true">
              <rect x="2" y="4" width="16" height="5.5" rx="0.8" fill="#009ADE" />
              <rect x="2" y="12" width="16" height="5.5" rx="0.8" fill="#78BE20" />
              <text
                x="38"
                y="17"
                textAnchor="middle"
                fill="#374151"
                fontFamily="Arial, Helvetica, sans-serif"
                fontWeight="700"
                fontSize="9.5"
                letterSpacing="-0.2"
              >
                mada
              </text>
            </svg>
          </span>

          {/* JCB */}
          <span
            aria-label="JCB"
            className="inline-flex h-10 w-[72px] items-center justify-center rounded-md border border-[#E5E2DC] bg-white px-2 shadow-[0_1px_2px_rgba(22,21,20,0.04)]"
          >
            <svg viewBox="0 0 46 28" className="h-7 w-10" aria-hidden="true">
              <rect x="4" y="3" width="11.5" height="22" rx="3" fill="#0E4C96" />
              <rect x="17.25" y="3" width="11.5" height="22" rx="3" fill="#E4002B" />
              <rect x="30.5" y="3" width="11.5" height="22" rx="3" fill="#007B40" />
              <text
                x="9.75"
                y="17"
                textAnchor="middle"
                fill="#FFFFFF"
                fontFamily="Arial, Helvetica, sans-serif"
                fontWeight="800"
                fontSize="8.5"
              >
                J
              </text>
              <text
                x="23"
                y="17"
                textAnchor="middle"
                fill="#FFFFFF"
                fontFamily="Arial, Helvetica, sans-serif"
                fontWeight="800"
                fontSize="8.5"
              >
                C
              </text>
              <text
                x="36.25"
                y="17"
                textAnchor="middle"
                fill="#FFFFFF"
                fontFamily="Arial, Helvetica, sans-serif"
                fontWeight="800"
                fontSize="8.5"
              >
                B
              </text>
            </svg>
          </span>

          {/* Apple Pay */}
          <span
            aria-label="Apple Pay"
            className="inline-flex h-10 w-[72px] items-center justify-center gap-1 rounded-md border border-[#E5E2DC] bg-white px-2 text-[#161514] shadow-[0_1px_2px_rgba(22,21,20,0.04)]"
          >
            <svg viewBox="0 0 14 16" className="h-4 w-3.5 shrink-0" fill="currentColor" aria-hidden="true">
              <path d="M11.6 8.5c0-1.9 1.5-2.8 1.6-2.9-.9-1.3-2.2-1.5-2.7-1.5-1.1-.1-2.2.7-2.8.7-.6 0-1.5-.7-2.4-.7-1.3 0-2.4.7-3.1 1.9-1.3 2.3-.3 5.7.9 7.5.6.9 1.4 1.9 2.3 1.9.9 0 1.3-.6 2.4-.6 1.1 0 1.4.6 2.4.6 1 0 1.6-.9 2.2-1.8.7-1 1-2 1-2.1 0 0-1.8-.7-1.8-3zM9.7 2.8c.5-.6.9-1.5.8-2.4-.8 0-1.7.5-2.2 1.2-.5.6-.9 1.5-.8 2.3.8.1 1.7-.4 2.2-1.1z" />
            </svg>
            <span className="text-[13px] font-semibold tracking-[-0.02em]">Pay</span>
          </span>
        </div>

        {/* Bottom Legal Bar */}
        <div className="border-t border-[#E5E2DC] bg-[#FAF9F6]">
          <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-3 px-4 py-4 text-center text-[10px] tracking-[0.14em] text-[#6B6560] uppercase sm:flex-row sm:px-5 sm:text-left sm:tracking-[0.16em] lg:px-10">
            <span>© 2026 Al Hashimi Pearls. All Rights Reserved.</span>
            <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-6">
              <button type="button" onClick={onOpenContact} className="hover:text-[#161514]">
                Manama · Bahrain
              </button>
              <button type="button" onClick={onOpenPrivacy} className="hover:text-[#161514]">
                Privacy Policy
              </button>
              <button
                type="button"
                data-pdf-hide="true"
                onClick={onExportPdf}
                disabled={isExportingPdf}
                className="inline-flex items-center gap-1.5 text-[#161514] underline underline-offset-4 hover:opacity-70 disabled:opacity-60"
              >
                {isExportingPdf ? (
                  <>
                    <Loader2 className="h-3 w-3 animate-spin" />
                    <span className="tabular-nums">
                      {pdfProgress ? `PDF ${pdfProgress.current}/${pdfProgress.total}` : 'Exporting'}
                    </span>
                  </>
                ) : pdfSaved ? (
                  <>
                    <Check className="h-3 w-3" />
                    <span>PDF Saved</span>
                  </>
                ) : (
                  <>
                    <Download className="h-3 w-3" />
                    <span>Presentation PDF</span>
                  </>
                )}
              </button>
              <span className="text-[#161514]">Powered by Fabric</span>
            </div>
          </div>
        </div>

      </footer>
    </>
  );
};
