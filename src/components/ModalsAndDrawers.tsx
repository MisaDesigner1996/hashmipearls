import React, { useState } from 'react';
import { Check, Heart, Minus, Plus, Trash2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CREATIONS, EditorialStory, JewelleryCreation } from '../data/jewelleryData';

const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

export interface BagItem {
  creationId: string;
  quantity: number;
  note?: string;
}

/* -------------------------------------------------------------------------- */
/* 1. Creation Detail Modal (PDP Lightbox)                                    */
/* -------------------------------------------------------------------------- */
interface CreationDetailModalProps {
  creation: JewelleryCreation | null;
  isWishlisted: boolean;
  onClose: () => void;
  onToggleWishlist: (id: string) => void;
  onAddToBag: (id: string, note?: string) => void;
}

export const CreationDetailModal: React.FC<CreationDetailModalProps> = ({
  creation,
  isWishlisted,
  onClose,
  onToggleWishlist,
  onAddToBag,
}) => {
  const [activeImage, setActiveImage] = useState<'primary' | 'secondary'>('primary');
  const [selectedFinish, setSelectedFinish] = useState('18k Yellow Gold · Standard');
  const [addedFeedback, setAddedFeedback] = useState(false);

  const displayImg =
    creation && activeImage === 'secondary' && creation.secondaryImage
      ? creation.secondaryImage
      : creation?.image ?? '';

  const handleAdd = () => {
    if (!creation) return;
    onAddToBag(creation.id, selectedFinish);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1800);
  };

  return (
    <AnimatePresence>
      {creation && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={creation.name}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: LUXURY_EASE }}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.38, ease: LUXURY_EASE }}
            className="relative z-10 grid max-h-[90vh] w-full max-w-4xl grid-cols-1 overflow-y-auto bg-white shadow-2xl md:grid-cols-2"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close creation details"
              className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center bg-white/90 text-[#161514] transition-colors hover:bg-white"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Left: Sticky Media */}
            <div className="bg-[#F3F1ED]">
              <div className="relative aspect-[3/4] w-full overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={displayImg}
                    src={displayImg}
                    alt={creation.name}
                    referrerPolicy="no-referrer"
                    initial={{ opacity: 0.55, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.55 }}
                    transition={{ duration: 0.35, ease: LUXURY_EASE }}
                    className="h-full w-full object-cover"
                  />
                </AnimatePresence>
              </div>
          {creation.secondaryImage && (
            <div className="flex gap-2 p-3">
              <button
                type="button"
                onClick={() => setActiveImage('primary')}
                className={`h-16 w-14 overflow-hidden border ${
                  activeImage === 'primary' ? 'border-[#161514]' : 'border-transparent opacity-70'
                }`}
              >
                <img
                  src={creation.image}
                  alt={`${creation.name} view 1`}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </button>
              <button
                type="button"
                onClick={() => setActiveImage('secondary')}
                className={`h-16 w-14 overflow-hidden border ${
                  activeImage === 'secondary' ? 'border-[#161514]' : 'border-transparent opacity-70'
                }`}
              >
                <img
                  src={creation.secondaryImage}
                  alt={`${creation.name} view 2`}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </button>
            </div>
          )}
        </div>

        {/* Right: Contiguous Purchase & Inquiry Module */}
        <div className="flex flex-col justify-between p-7 sm:p-10">
          <div>
            <div className="flex items-center gap-2 text-[10px] tracking-[0.18em] text-[#7A746E] uppercase">
              <span>{creation.collection}</span>
              <span aria-hidden="true">·</span>
              <span>{creation.category}</span>
            </div>

            <h2 className="font-editorial mt-3 text-[26px] leading-[1.15] font-normal text-[#161514] sm:text-[30px]">
              {creation.name}
            </h2>

            <p className="tabular-nums mt-2.5 text-[18px] font-semibold text-[#161514]">
              {creation.priceLabel}
            </p>

            <p className="mt-5 text-[13px] leading-[1.7] text-[#5C5752]">
              {creation.description}
            </p>

            <dl className="mt-6 space-y-3 border-t border-[#E5E2DC] pt-5 text-[12px]">
              <div>
                <dt className="text-[10px] tracking-[0.16em] text-[#7A746E] uppercase">
                  Crafted With
                </dt>
                <dd className="mt-0.5 text-[#161514]">{creation.materials}</dd>
              </div>
              <div>
                <dt className="text-[10px] tracking-[0.16em] text-[#7A746E] uppercase">
                  House / Collaboration
                </dt>
                <dd className="mt-0.5 text-[#161514]">
                  {creation.designer} · {creation.origin}
                </dd>
              </div>
            </dl>

            <div className="mt-6">
              <label
                htmlFor="creation-spec"
                className="block text-[10px] font-medium tracking-[0.16em] text-[#7A746E] uppercase"
              >
                Preferred Specification
              </label>
              <select
                id="creation-spec"
                value={selectedFinish}
                onChange={(e) => setSelectedFinish(e.target.value)}
                className="mt-2 w-full border border-[#D8D4CC] bg-white px-3.5 py-2.5 text-[12px] text-[#161514] focus:border-[#161514] focus:outline-none"
              >
                <option value="18k Yellow Gold · Standard">18k Yellow Gold · Standard</option>
                <option value="18k White Gold · Bespoke Sizing">
                  18k White Gold · Bespoke Sizing
                </option>
                <option value="Private Salon Viewing Request">Private Salon Viewing Request</option>
              </select>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3">
            <button
              type="button"
              onClick={handleAdd}
              className="flex w-full items-center justify-center gap-2 bg-[#161514] px-6 py-3.5 text-[11px] font-medium tracking-[0.18em] text-white uppercase transition-colors hover:bg-[#2E2B28]"
            >
              {addedFeedback ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  <span>Added to Private Selection</span>
                </>
              ) : (
                <span>Add to Selection Bag</span>
              )}
            </button>

            <button
              type="button"
              onClick={() => onToggleWishlist(creation.id)}
              className="flex w-full items-center justify-center gap-2 border border-[#D8D4CC] px-6 py-3 text-[11px] font-medium tracking-[0.18em] text-[#161514] uppercase transition-colors hover:border-[#161514]"
            >
              <Heart
                className={`h-3.5 w-3.5 ${isWishlisted ? 'fill-[#161514] text-[#161514]' : ''}`}
              />
              <span>{isWishlisted ? 'Saved in Wishlist' : 'Save to Wishlist'}</span>
            </button>
          </div>
        </div>
      </motion.div>
    </div>
      )}
    </AnimatePresence>
  );
};

/* -------------------------------------------------------------------------- */
/* 2. Slide-Over Bag & Wishlist Drawer                                        */
/* -------------------------------------------------------------------------- */
interface BagAndWishlistDrawerProps {
  mode: 'bag' | 'wishlist' | null;
  bagItems: BagItem[];
  wishlistIds: string[];
  onClose: () => void;
  onSwitchMode: (mode: 'bag' | 'wishlist') => void;
  onUpdateQty: (creationId: string, delta: number) => void;
  onRemoveFromBag: (creationId: string) => void;
  onMoveWishlistToBag: (creationId: string) => void;
  onToggleWishlist: (creationId: string) => void;
  onClearBag: () => void;
}

export const BagAndWishlistDrawer: React.FC<BagAndWishlistDrawerProps> = ({
  mode,
  bagItems,
  wishlistIds,
  onClose,
  onSwitchMode,
  onUpdateQty,
  onRemoveFromBag,
  onMoveWishlistToBag,
  onToggleWishlist,
  onClearBag,
}) => {
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [orderSubmitted, setOrderSubmitted] = useState<string | null>(null);

  const resolvedBag = bagItems
    .map((entry) => {
      const creation = CREATIONS.find((c) => c.id === entry.creationId);
      return creation ? { ...entry, creation } : null;
    })
    .filter((item): item is NonNullable<typeof item> => item !== null);

  const subtotal = resolvedBag.reduce(
    (sum, item) => sum + item.creation.priceAmount * item.quantity,
    0,
  );

  const resolvedWishlist = wishlistIds
    .map((id) => CREATIONS.find((c) => c.id === id))
    .filter((c): c is JewelleryCreation => Boolean(c));

  const handleCheckoutRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !clientEmail.trim()) return;
    const refNumber = `AHP-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderSubmitted(refNumber);
    onClearBag();
    setClientName('');
    setClientEmail('');
  };

  return (
    <AnimatePresence>
      {mode && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={mode === 'bag' ? 'Private Selection Bag' : 'Saved Wishlist'}
          className="fixed inset-0 z-50 flex justify-end"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: LUXURY_EASE }}
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={onClose}
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.42, ease: LUXURY_EASE }}
            className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
          >
        {/* Header & Switcher */}
        <div className="flex items-center justify-between border-b border-[#E5E2DC] px-6 py-5">
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => {
                setOrderSubmitted(null);
                onSwitchMode('bag');
              }}
              className={`text-[11px] font-medium tracking-[0.18em] uppercase ${
                mode === 'bag'
                  ? 'border-b border-[#161514] pb-1 text-[#161514]'
                  : 'pb-1 text-[#7A746E] hover:text-[#161514]'
              }`}
            >
              Selection ({resolvedBag.reduce((acc, i) => acc + i.quantity, 0)})
            </button>
            <button
              type="button"
              onClick={() => {
                setOrderSubmitted(null);
                onSwitchMode('wishlist');
              }}
              className={`text-[11px] font-medium tracking-[0.18em] uppercase ${
                mode === 'wishlist'
                  ? 'border-b border-[#161514] pb-1 text-[#161514]'
                  : 'pb-1 text-[#7A746E] hover:text-[#161514]'
              }`}
            >
              Wishlist ({resolvedWishlist.length})
            </button>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close drawer"
            className="p-1.5 text-[#6B6560] hover:text-[#161514]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {mode === 'bag' ? (
            orderSubmitted ? (
              <div className="border border-[#D8D4CC] bg-[#FAF9F6] p-6">
                <p className="text-[10px] font-medium tracking-[0.18em] text-[#8E733E] uppercase">
                  Concierge Request Confirmed
                </p>
                <h3 className="font-editorial mt-2 text-[26px] text-[#161514]">
                  Reference {orderSubmitted}
                </h3>
                <p className="mt-3 text-[13px] leading-[1.6] text-[#5C5752]">
                  Our private client specialist in Manama has received your selection and will
                  contact you shortly to arrange your viewing or acquisition.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setOrderSubmitted(null);
                    onClose();
                  }}
                  className="mt-6 w-full bg-[#161514] py-3 text-[11px] font-medium tracking-[0.18em] text-white uppercase"
                >
                  Continue Exploring
                </button>
              </div>
            ) : resolvedBag.length === 0 ? (
              <div className="py-16 text-center">
                <p className="font-editorial text-[24px] text-[#161514]">Your selection is empty</p>
                <p className="mt-2 text-[13px] text-[#6B6560]">
                  Explore our fine pearl and high jewellery creations to curate a private viewing.
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                {resolvedBag.map(({ creation, quantity, note }) => (
                  <div
                    key={creation.id}
                    className="flex gap-4 border-b border-[#E5E2DC] pb-5"
                  >
                    <img
                      src={creation.image}
                      alt={creation.name}
                      referrerPolicy="no-referrer"
                      className="h-24 w-20 shrink-0 object-cover bg-[#F3F1ED]"
                    />
                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="text-[11px] font-medium tracking-[0.1em] text-[#161514] uppercase">
                            {creation.name}
                          </h4>
                          <button
                            type="button"
                            onClick={() => onRemoveFromBag(creation.id)}
                            aria-label={`Remove ${creation.name}`}
                            className="text-[#7A746E] hover:text-[#161514]"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        {note && <p className="mt-0.5 text-[11px] text-[#7A746E]">{note}</p>}
                        <p className="tabular-nums mt-1 text-[12px] text-[#161514]">
                          {creation.priceLabel}
                        </p>
                      </div>

                      <div className="mt-3 flex items-center gap-3">
                        <div className="flex items-center border border-[#D8D4CC]">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(creation.id, -1)}
                            aria-label="Decrease quantity"
                            className="p-1.5 text-[#161514] hover:bg-[#F3F1ED]"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="tabular-nums px-2.5 text-[11px]">{quantity}</span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(creation.id, 1)}
                            aria-label="Increase quantity"
                            className="p-1.5 text-[#161514] hover:bg-[#F3F1ED]"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )
          ) : resolvedWishlist.length === 0 ? (
            <div className="py-16 text-center">
              <p className="font-editorial text-[24px] text-[#161514]">No saved creations yet</p>
              <p className="mt-2 text-[13px] text-[#6B6560]">
                Tap the heart icon on any creation to save favourites for later consideration.
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              {resolvedWishlist.map((creation) => (
                <div
                  key={creation.id}
                  className="flex gap-4 border-b border-[#E5E2DC] pb-5"
                >
                  <img
                    src={creation.image}
                    alt={creation.name}
                    referrerPolicy="no-referrer"
                    className="h-24 w-20 shrink-0 object-cover bg-[#F3F1ED]"
                  />
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <h4 className="text-[11px] font-medium tracking-[0.1em] text-[#161514] uppercase">
                        {creation.name}
                      </h4>
                      <p className="tabular-nums mt-1 text-[12px] text-[#6B6560]">
                        {creation.priceLabel}
                      </p>
                    </div>
                    <div className="mt-3 flex items-center gap-4">
                      <button
                        type="button"
                        onClick={() => onMoveWishlistToBag(creation.id)}
                        className="text-[10px] font-medium tracking-[0.16em] text-[#161514] uppercase underline underline-offset-4"
                      >
                        Add to Selection
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleWishlist(creation.id)}
                        className="text-[10px] tracking-[0.14em] text-[#7A746E] uppercase hover:text-[#161514]"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Bag Checkout / Concierge Footer */}
        {mode === 'bag' && resolvedBag.length > 0 && !orderSubmitted && (
          <form
            onSubmit={handleCheckoutRequest}
            className="border-t border-[#E5E2DC] bg-[#FAF9F6] p-6"
          >
            <div className="flex items-baseline justify-between">
              <span className="text-[11px] font-medium tracking-[0.16em] text-[#6B6560] uppercase">
                Estimated Value
              </span>
              <span className="tabular-nums font-editorial text-[24px] text-[#161514]">
                BHD {subtotal.toLocaleString()}
              </span>
            </div>

            <div className="mt-4 space-y-2.5">
              <input
                type="text"
                required
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="Your Full Name"
                className="w-full border border-[#D8D4CC] bg-white px-3.5 py-2 text-[12px] text-[#161514] placeholder:text-[#9B948D] focus:border-[#161514] focus:outline-none"
              />
              <input
                type="email"
                required
                value={clientEmail}
                onChange={(e) => setClientEmail(e.target.value)}
                placeholder="Email for Private Concierge"
                className="w-full border border-[#D8D4CC] bg-white px-3.5 py-2 text-[12px] text-[#161514] placeholder:text-[#9B948D] focus:border-[#161514] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="mt-4 w-full bg-[#161514] py-3.5 text-[11px] font-medium tracking-[0.18em] text-white uppercase transition-colors hover:bg-[#2E2B28]"
            >
              Request Private Viewing / Purchase
            </button>
          </form>
        )}
      </motion.div>
    </div>
      )}
    </AnimatePresence>
  );
};

/* -------------------------------------------------------------------------- */
/* 3. Editorial Journal & Exhibition Reader Modal                             */
/* -------------------------------------------------------------------------- */
interface StoryReaderModalProps {
  story: EditorialStory | null;
  onClose: () => void;
  onBookViewing: () => void;
}

export const StoryReaderModal: React.FC<StoryReaderModalProps> = ({
  story,
  onClose,
  onBookViewing,
}) => {
  return (
    <AnimatePresence>
      {story && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={story.title}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: LUXURY_EASE }}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.38, ease: LUXURY_EASE }}
            className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto bg-white p-6 shadow-2xl sm:p-10"
          >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close story"
          className="absolute right-5 top-5 p-1.5 text-[#6B6560] hover:text-[#161514]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex flex-wrap items-center gap-2 text-[11px] text-[#7A746E]">
          <span className="uppercase tracking-[0.16em]">{story.kicker}</span>
          <span aria-hidden="true">·</span>
          <span>{story.date}</span>
          {story.readTime && (
            <>
              <span aria-hidden="true">·</span>
              <span>{story.readTime}</span>
            </>
          )}
        </div>

        <h2 className="font-editorial mt-3 text-[32px] leading-[1.15] font-normal text-[#161514] sm:text-[38px]">
          {story.title}
        </h2>

        {story.location && (
          <p className="mt-2 text-[12px] tracking-[0.08em] text-[#8E733E]">{story.location}</p>
        )}

        <div className="mt-6 aspect-[16/10] w-full overflow-hidden bg-[#F3F1ED]">
          <img
            src={story.image}
            alt={story.title}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
        </div>

        <div className="mt-6 space-y-4 text-[14px] leading-[1.75] text-[#45413D]">
          {story.body.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-8 flex items-center justify-between border-t border-[#E5E2DC] pt-6">
          <button
            type="button"
            onClick={() => {
              onClose();
              onBookViewing();
            }}
            className="bg-[#161514] px-6 py-3 text-[11px] font-medium tracking-[0.18em] text-white uppercase transition-colors hover:bg-[#2E2B28]"
          >
            Arrange a Private Viewing
          </button>
          <button
            type="button"
            onClick={onClose}
            className="text-[11px] font-medium tracking-[0.16em] text-[#6B6560] uppercase hover:text-[#161514]"
          >
            Close
          </button>
        </div>
      </motion.div>
    </div>
      )}
    </AnimatePresence>
  );
};

/* -------------------------------------------------------------------------- */
/* 4. Private Consultation / Contact Modal                                    */
/* -------------------------------------------------------------------------- */
interface ContactSalonModalProps {
  open: boolean;
  onClose: () => void;
}

export const ContactSalonModal: React.FC<ContactSalonModalProps> = ({ open, onClose }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [interest, setInterest] = useState('High Jewellery & Natural Pearls');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSent(true);
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Contact Al Hashimi Pearls"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: LUXURY_EASE }}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.38, ease: LUXURY_EASE }}
            className="relative z-10 w-full max-w-lg bg-white p-7 shadow-2xl sm:p-10"
          >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close contact dialog"
          className="absolute right-5 top-5 p-1.5 text-[#6B6560] hover:text-[#161514]"
        >
          <X className="h-5 w-5" />
        </button>

        <p className="text-[10px] font-medium tracking-[0.2em] text-[#7A746E] uppercase">
          Client Concierge · Bahrain Flagship
        </p>
        <h2 className="font-editorial mt-2 text-[32px] font-normal text-[#161514]">
          Private Appointments &amp; Inquiries
        </h2>
        <p className="mt-2 text-[13px] leading-[1.6] text-[#5C5752]">
          Connect with our Manama salon or Jewellery Arabia exhibition specialists for bespoke pearl
          commissions and private viewings.
        </p>

        {sent ? (
          <div className="mt-6 border border-[#D8D4CC] bg-[#FAF9F6] p-6">
            <div className="flex items-center gap-2 text-[#161514]">
              <Check className="h-4 w-4 text-[#8E733E]" />
              <span className="font-editorial text-[22px]">Inquiry Received</span>
            </div>
            <p className="mt-2 text-[13px] leading-[1.6] text-[#5C5752]">
              Thank you, {name}. Our private client team will respond to {email} within one
              business day.
            </p>
            <button
              type="button"
              onClick={() => {
                setSent(false);
                setName('');
                setEmail('');
                setMessage('');
                onClose();
              }}
              className="mt-5 w-full bg-[#161514] py-3 text-[11px] font-medium tracking-[0.18em] text-white uppercase"
            >
              Return to Showcase
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="contact-name"
                className="block text-[10px] font-medium tracking-[0.16em] text-[#7A746E] uppercase"
              >
                Full Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1.5 w-full border border-[#D8D4CC] px-3.5 py-2.5 text-[13px] text-[#161514] focus:border-[#161514] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block text-[10px] font-medium tracking-[0.16em] text-[#7A746E] uppercase"
              >
                Email Address
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1.5 w-full border border-[#D8D4CC] px-3.5 py-2.5 text-[13px] text-[#161514] focus:border-[#161514] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="contact-interest"
                className="block text-[10px] font-medium tracking-[0.16em] text-[#7A746E] uppercase"
              >
                Area of Interest
              </label>
              <select
                id="contact-interest"
                value={interest}
                onChange={(e) => setInterest(e.target.value)}
                className="mt-1.5 w-full border border-[#D8D4CC] bg-white px-3.5 py-2.5 text-[13px] text-[#161514] focus:border-[#161514] focus:outline-none"
              >
                <option>High Jewellery &amp; Natural Pearls</option>
                <option>Privé Fine Jewellery Capsule</option>
                <option>Ena J Singh Collaborations</option>
                <option>Bespoke Bridal Commission</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-[10px] font-medium tracking-[0.16em] text-[#7A746E] uppercase"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Preferred dates or pieces of interest..."
                className="mt-1.5 w-full border border-[#D8D4CC] px-3.5 py-2.5 text-[13px] text-[#161514] placeholder:text-[#9B948D] focus:border-[#161514] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#161514] py-3.5 text-[11px] font-medium tracking-[0.18em] text-white uppercase transition-colors hover:bg-[#2E2B28]"
            >
              Send Appointment Request
            </button>
          </form>
        )}
      </motion.div>
    </div>
      )}
    </AnimatePresence>
  );
};

/* -------------------------------------------------------------------------- */
/* 5. Privacy Policy Modal                                                    */
/* -------------------------------------------------------------------------- */
export const PrivacyModal: React.FC<{ open: boolean; onClose: () => void }> = ({
  open,
  onClose,
}) => {
  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Privacy Policy"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: LUXURY_EASE }}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.38, ease: LUXURY_EASE }}
            className="relative z-10 max-h-[85vh] w-full max-w-lg overflow-y-auto bg-white p-7 shadow-2xl sm:p-10"
          >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close privacy policy"
          className="absolute right-5 top-5 p-1.5 text-[#6B6560] hover:text-[#161514]"
        >
          <X className="h-5 w-5" />
        </button>
        <p className="text-[10px] font-medium tracking-[0.2em] text-[#7A746E] uppercase">
          Al Hashimi Pearls
        </p>
        <h2 className="font-editorial mt-2 text-[30px] font-normal text-[#161514]">
          Privacy Policy
        </h2>
        <div className="mt-4 space-y-3 text-[13px] leading-[1.65] text-[#5C5752]">
          <p>
            Al Hashimi Pearls respects client confidentiality. Any contact details shared for
            private viewings, bespoke commissions, or editorial newsletter updates are used
            exclusively by our salon team to coordinate your requested services.
          </p>
          <p>
            Your saved wishlist and selection bag preferences remain stored locally in your browser
            for a seamless browsing experience and are never sold or shared with third parties.
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="mt-6 w-full bg-[#161514] py-3 text-[11px] font-medium tracking-[0.18em] text-white uppercase"
        >
          Close
        </button>
      </motion.div>
    </div>
      )}
    </AnimatePresence>
  );
};

/* -------------------------------------------------------------------------- */
/* 6. Client Login / Private Salon Account Modal                              */
/* -------------------------------------------------------------------------- */
interface ClientLoginModalProps {
  open: boolean;
  clientEmail: string | null;
  onClose: () => void;
  onLogin: (email: string) => void;
  onLogout: () => void;
}

export const ClientLoginModal: React.FC<ClientLoginModalProps> = ({
  open,
  clientEmail,
  onClose,
  onLogin,
  onLogout,
}) => {
  const [authMode, setAuthMode] = useState<'signin' | 'create'>('signin');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    const label = authMode === 'create' && fullName.trim() ? `${fullName.trim()} (${email.trim()})` : email.trim();
    onLogin(label);
    setFullName('');
    setEmail('');
    setPhone('');
    setPassword('');
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Client Account"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: LUXURY_EASE }}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.38, ease: LUXURY_EASE }}
            className="relative z-10 w-full max-w-md bg-white p-7 shadow-2xl sm:p-10"
          >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close login dialog"
          className="absolute right-5 top-5 p-1.5 text-[#6B6560] hover:text-[#161514]"
        >
          <X className="h-5 w-5" />
        </button>

        <p className="text-[10px] font-medium tracking-[0.2em] text-[#7A746E] uppercase">
          Al Hashimi Pearls · Private Client
        </p>

        {clientEmail ? (
          <div className="mt-3">
            <h2 className="font-editorial text-[30px] font-normal text-[#161514]">
              Client Profile
            </h2>
            <p className="mt-3 text-[13px] leading-[1.6] text-[#5C5752]">
              Signed in as <span className="font-medium text-[#161514]">{clientEmail}</span>. Your
              wishlist and private viewing selections are saved to your session.
            </p>
            <button
              type="button"
              onClick={() => {
                onLogout();
                onClose();
              }}
              className="mt-6 w-full border border-[#161514] py-3 text-[11px] font-medium tracking-[0.18em] text-[#161514] uppercase transition-colors hover:bg-[#161514] hover:text-white"
            >
              Sign Out
            </button>
          </div>
        ) : (
          <div className="mt-4">
            {/* Sign In / Create Account Switcher */}
            <div className="flex border-b border-[#E5E2DC]">
              <button
                type="button"
                onClick={() => setAuthMode('signin')}
                className={`flex-1 pb-2.5 text-[11px] font-medium tracking-[0.16em] uppercase transition-colors ${
                  authMode === 'signin'
                    ? 'border-b-2 border-[#161514] text-[#161514]'
                    : 'text-[#7A746E] hover:text-[#161514]'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => setAuthMode('create')}
                className={`flex-1 pb-2.5 text-[11px] font-medium tracking-[0.16em] uppercase transition-colors ${
                  authMode === 'create'
                    ? 'border-b-2 border-[#161514] text-[#161514]'
                    : 'text-[#7A746E] hover:text-[#161514]'
                }`}
              >
                Create Account
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <h2 className="font-editorial text-[30px] font-normal text-[#161514]">
                {authMode === 'signin' ? 'Client Sign In' : 'Create Client Account'}
              </h2>
              <p className="text-[13px] leading-[1.6] text-[#5C5752]">
                {authMode === 'signin'
                  ? 'Access your saved wishlist, private viewing requests, and bespoke commission notes.'
                  : 'Register for private high jewellery previews, wishlist saving, and tailored salon appointments.'}
              </p>

              {authMode === 'create' && (
                <div>
                  <label
                    htmlFor="login-fullname"
                    className="block text-[10px] font-medium tracking-[0.16em] text-[#7A746E] uppercase"
                  >
                    Full Name
                  </label>
                  <input
                    id="login-fullname"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your Full Name"
                    className="mt-1.5 w-full border border-[#D8D4CC] px-3.5 py-2.5 text-[13px] text-[#161514] focus:border-[#161514] focus:outline-none"
                  />
                </div>
              )}

              <div>
                <label
                  htmlFor="login-email"
                  className="block text-[10px] font-medium tracking-[0.16em] text-[#7A746E] uppercase"
                >
                  Email Address
                </label>
                <input
                  id="login-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="client@example.com"
                  className="mt-1.5 w-full border border-[#D8D4CC] px-3.5 py-2.5 text-[13px] text-[#161514] focus:border-[#161514] focus:outline-none"
                />
              </div>

              {authMode === 'create' && (
                <div>
                  <label
                    htmlFor="login-phone"
                    className="block text-[10px] font-medium tracking-[0.16em] text-[#7A746E] uppercase"
                  >
                    Phone (Optional)
                  </label>
                  <input
                    id="login-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+973 ..."
                    className="mt-1.5 w-full border border-[#D8D4CC] px-3.5 py-2.5 text-[13px] text-[#161514] focus:border-[#161514] focus:outline-none"
                  />
                </div>
              )}

              <div>
                <label
                  htmlFor="login-password"
                  className="block text-[10px] font-medium tracking-[0.16em] text-[#7A746E] uppercase"
                >
                  Passcode
                </label>
                <input
                  id="login-password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="mt-1.5 w-full border border-[#D8D4CC] px-3.5 py-2.5 text-[13px] text-[#161514] focus:border-[#161514] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#161514] py-3.5 text-[11px] font-medium tracking-[0.18em] text-white uppercase transition-colors hover:bg-[#2E2B28]"
              >
                {authMode === 'signin' ? 'Sign In' : 'Create Account'}
              </button>
            </form>
          </div>
        )}
      </motion.div>
    </div>
      )}
    </AnimatePresence>
  );
};

