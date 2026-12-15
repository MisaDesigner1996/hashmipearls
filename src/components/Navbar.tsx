import React, { useEffect, useState } from 'react';
import { Heart, Menu, ShoppingBag, User, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BRAND_ASSETS } from '../data/jewelleryData';

interface NavbarProps {
  wishlistCount: number;
  bagCount: number;
  clientEmail: string | null;
  onOpenWishlist: () => void;
  onOpenBag: () => void;
  onOpenLogin: () => void;
  onOpenContact: () => void;
  onNavigate: (sectionId: string) => void;
}

const NAV_LINKS = [
  { label: 'Home', target: 'home' },
  { label: 'Collections', target: 'collections' },
  { label: 'High Jewellery', target: 'high-jewellery' },
  { label: 'Our Story', target: 'our-story' },
  { label: 'Designers', target: 'designers' },
  { label: 'Contact', target: 'contact' },
];

const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

export const Navbar: React.FC<NavbarProps> = ({
  wishlistCount,
  bagCount,
  clientEmail,
  onOpenWishlist,
  onOpenBag,
  onOpenLogin,
  onOpenContact,
  onNavigate,
}) => {
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (target: string) => {
    setMobileOpen(false);
    if (target === 'contact') {
      onOpenContact();
      return;
    }
    onNavigate(target);
  };

  return (
    <div data-pdf-header="true" className="fixed top-0 left-0 right-0 z-40">
      {/* Slim Top Announcement Bar */}
      <AnimatePresence initial={false}>
        {showAnnouncement && (
          <motion.div
            initial={{ height: 28, opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: LUXURY_EASE }}
            className="relative flex items-center justify-center overflow-hidden bg-[#111111] px-8 text-[9px] font-medium tracking-[0.14em] text-white uppercase sm:text-[10px] sm:tracking-[0.2em]"
          >
            <span className="truncate py-1.5">
              Private Viewings &amp; Bespoke Pearl Commissions Available
            </span>
            <button
              type="button"
              onClick={() => setShowAnnouncement(false)}
              aria-label="Dismiss announcement"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-white/70 transition-colors hover:text-white sm:right-3"
            >
              <X className="h-3 w-3" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Navigation Bar */}
      <header
        className={`transition-all duration-500 ease-out ${
          scrolled
            ? 'border-b border-[#E5E2DC] bg-white/95 text-[#161514] shadow-[0_4px_24px_rgba(22,21,20,0.04)] backdrop-blur-md'
            : 'bg-gradient-to-b from-black/60 via-black/30 to-transparent text-white'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-2 px-4 sm:h-[92px] sm:gap-4 sm:px-5 lg:px-8 xl:px-10">
          {/* Left: Transparent Brand Logo */}
          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.25, ease: LUXURY_EASE }}
            onClick={() => handleNavClick('home')}
            aria-label="Al Hashimi Pearls Home"
            className="flex shrink-0 items-center py-1"
          >
            <img
              src={BRAND_ASSETS.transparentLogo}
              alt="Hashimi Bahrain"
              referrerPolicy="no-referrer"
              className={`h-12 w-auto origin-left scale-[1.08] object-contain transition-all duration-500 sm:h-[76px] sm:scale-[1.18] lg:h-[84px] ${
                scrolled ? 'invert' : ''
              }`}
            />
          </motion.button>

          {/* Center: Clean Single-Line Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center justify-center gap-4 lg:flex xl:gap-7"
          >
            {NAV_LINKS.map((item) => (
              <button
                key={item.target}
                type="button"
                onClick={() => handleNavClick(item.target)}
                className="group relative whitespace-nowrap shrink-0 py-1 text-[10px] font-medium tracking-[0.16em] uppercase transition-opacity hover:opacity-85 xl:text-[11px]"
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className={`absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100 ${
                    scrolled ? 'bg-[#161514]' : 'bg-white'
                  }`}
                />
              </button>
            ))}
          </nav>

          {/* Right: Prominent Wishlist, Bag, and Login Icons */}
          <div className="flex items-center gap-1.5 shrink-0 sm:gap-3.5">
            <div
              className={`flex items-center gap-0.5 rounded-full border px-1.5 py-0.5 backdrop-blur-md transition-colors duration-300 sm:gap-1 sm:px-2 sm:py-1 ${
                scrolled
                  ? 'border-[#E5E2DC] bg-[#FAF9F6] text-[#161514]'
                  : 'border-white/30 bg-black/40 text-white'
              }`}
            >
              <motion.button
                type="button"
                whileTap={{ scale: 0.92 }}
                onClick={onOpenWishlist}
                aria-label="Open saved wishlist"
                title="Wishlist"
                className="flex h-7 items-center gap-1 rounded-full px-1.5 transition-colors hover:bg-white/15 sm:h-8 sm:gap-1.5 sm:px-2"
              >
                <Heart
                  strokeWidth={1.85}
                  className={`h-4 w-4 transition-transform duration-300 sm:h-[18px] sm:w-[18px] ${
                    wishlistCount > 0 ? 'fill-current scale-105' : ''
                  }`}
                />
                {wishlistCount > 0 && (
                  <motion.span
                    key={wishlistCount}
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 450, damping: 24 }}
                    className="tabular-nums text-[10px] font-semibold sm:text-[11px]"
                  >
                    {wishlistCount}
                  </motion.span>
                )}
              </motion.button>

              <span
                aria-hidden="true"
                className={`h-3.5 w-px sm:h-4 ${scrolled ? 'bg-[#E5E2DC]' : 'bg-white/25'}`}
              />

              <motion.button
                type="button"
                whileTap={{ scale: 0.92 }}
                onClick={onOpenBag}
                aria-label="Open private selection bag"
                title="Selection Bag"
                className="flex h-7 items-center gap-1 rounded-full px-1.5 transition-colors hover:bg-white/15 sm:h-8 sm:gap-1.5 sm:px-2"
              >
                <ShoppingBag strokeWidth={1.85} className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
                <motion.span
                  key={bagCount}
                  initial={{ scale: 0.7, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 450, damping: 24 }}
                  className="tabular-nums text-[10px] font-semibold sm:text-[11px]"
                >
                  {bagCount}
                </motion.span>
              </motion.button>

              <span
                aria-hidden="true"
                className={`h-3.5 w-px sm:h-4 ${scrolled ? 'bg-[#E5E2DC]' : 'bg-white/25'}`}
              />

              <motion.button
                type="button"
                whileTap={{ scale: 0.92 }}
                onClick={onOpenLogin}
                aria-label={clientEmail ? `Account (${clientEmail})` : 'Client login'}
                title={clientEmail ? `Signed in as ${clientEmail}` : 'Client Login'}
                className="flex h-7 w-7 items-center justify-center rounded-full transition-colors hover:bg-white/15 sm:h-8 sm:w-8"
              >
                <User strokeWidth={1.85} className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
              </motion.button>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="flex h-9 w-9 items-center justify-center lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 flex">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: LUXURY_EASE }}
              className="fixed inset-0 bg-black/50 backdrop-blur-xs"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.42, ease: LUXURY_EASE }}
              className="relative z-10 flex h-full w-80 max-w-[85vw] flex-col justify-between bg-white p-8 text-[#161514] shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#E5E2DC] pb-5">
                  <span className="font-editorial text-2xl">Al Hashimi Pearls</span>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="p-1.5 text-[#6B6560] hover:text-[#161514]"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
                <nav className="mt-8 flex flex-col gap-5">
                  {NAV_LINKS.map((item, idx) => (
                    <motion.button
                      key={item.target}
                      type="button"
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.35, delay: 0.08 + idx * 0.04, ease: LUXURY_EASE }}
                      onClick={() => handleNavClick(item.target)}
                      className="text-left text-xs font-medium tracking-[0.18em] text-[#161514] uppercase transition-colors hover:text-[#8E733E]"
                    >
                      {item.label}
                    </motion.button>
                  ))}
                </nav>
              </div>

              <div className="space-y-3 border-t border-[#E5E2DC] pt-6">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenLogin();
                  }}
                  className="w-full border border-[#D8D4CC] px-5 py-2.5 text-[11px] font-medium tracking-[0.18em] text-[#161514] uppercase transition-colors hover:border-[#161514]"
                >
                  {clientEmail ? 'Client Account' : 'Client Login'}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavClick('collections')}
                  className="w-full bg-[#161514] px-5 py-3 text-[11px] font-medium tracking-[0.18em] text-white uppercase transition-colors hover:bg-[#2E2B28]"
                >
                  Discover Our Collections
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
