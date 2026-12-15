import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BRAND_ASSETS } from '../data/jewelleryData';

interface HeroSplitProps {
  onExploreCollections: () => void;
}

const HERO_SLIDES = [
  {
    src: '/assets/aistudio/SnapInsta-Ai_3769893724563006156_08b52477.jpg',
    alt: 'Model wearing emerald and diamond floral collar necklace and earrings at Al Hashimi Pearls',
    position: 'object-[center_18%]',
  },
  {
    src: '/assets/aistudio/SnapInsta-Ai_3769893724571407142_484a2a90.jpg',
    alt: 'Model wearing architectural emerald and diamond high jewellery choker',
    position: 'object-top',
  },
  {
    src: '/assets/aistudio/SnapInsta-Ai_3611115468999547239__1__41faf8a8.jpg',
    alt: 'Model wearing multi-strand natural pearl and emerald tassel lariat necklace',
    position: 'object-center',
  },
  {
    src: '/assets/aistudio/SnapInsta-Ai_3568555975489108236_377fbf78.jpg',
    alt: 'Model wearing Al Qasr gold filigree, natural pearl, and emerald chandelier earrings',
    position: 'object-center',
  },
];

export const HeroSplit: React.FC<HeroSplitProps> = ({ onExploreCollections }) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [videoFailed, setVideoFailed] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [prevSlide, setPrevSlide] = useState(0);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.defaultMuted = true;
    vid.muted = true;
    const playPromise = vid.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        setIsPlaying(false);
      });
    }
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((current) => {
        setPrevSlide(current);
        return (current + 1) % HERO_SLIDES.length;
      });
    }, 4800);
    return () => window.clearInterval(timer);
  }, []);

  const handleSelectSlide = (index: number) => {
    if (index === activeSlide) return;
    setPrevSlide(activeSlide);
    setActiveSlide(index);
  };

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      const p = vid.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => setIsPlaying(false));
      }
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setIsMuted(vid.muted);
  };

  const currentSlideData = HERO_SLIDES[activeSlide];
  const previousSlideData = HERO_SLIDES[prevSlide];

  return (
    <section
      id="home"
      className="relative grid w-full grid-cols-1 overflow-hidden bg-[#141414] lg:h-[88vh] lg:min-h-[620px] lg:max-h-[900px] lg:grid-cols-2"
    >
      {/* Left Side: Autoplaying Showcase Video (100% Reference Split Layout) */}
      <div className="relative h-[34vh] min-h-[210px] w-full overflow-hidden bg-[#121212] sm:h-[44vh] sm:min-h-[320px] lg:h-full">
        <img
          src={BRAND_ASSETS.heroVideoPoster}
          alt="Al Hashimi Pearls multi-strand natural pearl choker and ring showcase"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover"
        />
        {!videoFailed && (
          <video
            ref={videoRef}
            poster={BRAND_ASSETS.heroVideoPoster}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onCanPlay={(e) => {
              const vid = e.currentTarget;
              if (vid.paused && isPlaying) {
                vid.muted = isMuted;
                vid.play().catch(() => {});
              }
            }}
            onError={() => setVideoFailed(true)}
            className="relative z-[1] h-full w-full object-cover"
          >
            <source src={BRAND_ASSETS.heroVideo} type="video/mp4" />
          </video>
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-b from-black/45 via-transparent to-black/35"
        />

        {/* Subtle Video Controls */}
        {!videoFailed && (
          <div data-pdf-hide="true" className="absolute bottom-3.5 left-4 z-10 flex items-center gap-2 sm:bottom-5 sm:left-5">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? 'Pause showcase video' : 'Play showcase video'}
              className="flex h-8 w-8 items-center justify-center bg-black/45 text-white backdrop-blur-xs transition-colors hover:bg-black/75 sm:h-9 sm:w-9"
            >
              {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            </button>
            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? 'Unmute showcase video' : 'Mute showcase video'}
              className="flex h-8 w-8 items-center justify-center bg-black/45 text-white backdrop-blur-xs transition-colors hover:bg-black/75 sm:h-9 sm:w-9"
            >
              {isMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
            </button>
          </div>
        )}
      </div>

      {/* Right Side: Auto-Cycling Editorial Images with Ripple Wave Reveal + Overlaid Headline & CTA */}
      <div className="relative h-[50vh] min-h-[345px] w-full overflow-hidden bg-[#1C1A18] sm:h-[54vh] sm:min-h-[420px] lg:h-full">
        {/* Base Layer (previous slide stays visible underneath during ripple expansion) */}
        <img
          src={previousSlideData.src}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className={`absolute inset-0 h-full w-full object-cover ${previousSlideData.position}`}
        />

        {/* Incoming Slide with Expanding Radial Ripple Clip & Wave Ring */}
        <AnimatePresence mode="sync">
          <motion.div
            key={activeSlide}
            initial={{
              clipPath: 'circle(0% at 50% 45%)',
              scale: 1.06,
              opacity: 0.9,
            }}
            animate={{
              clipPath: 'circle(145% at 50% 45%)',
              scale: 1,
              opacity: 1,
            }}
            transition={{
              duration: 1.35,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute inset-0 h-full w-full"
          >
            <img
              src={currentSlideData.src}
              alt={currentSlideData.alt}
              referrerPolicy="no-referrer"
              className={`h-full w-full object-cover ${currentSlideData.position}`}
            />
          </motion.div>
        </AnimatePresence>

        {/* Subtle Luminous Ripple Wave Ring */}
        <motion.div
          key={`ring-${activeSlide}`}
          aria-hidden="true"
          initial={{ scale: 0.15, opacity: 0.55 }}
          animate={{ scale: 2.3, opacity: 0 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute left-1/2 top-[45%] h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/45"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/25"
        />

        {/* Bottom-left Hero Copy matching reference layout placement */}
        <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-10 lg:p-12">
          <div className="max-w-xl text-white">
            {/* Minimal Slide Dots */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="mb-3 flex items-center gap-2 sm:mb-4"
            >
              {HERO_SLIDES.map((slide, index) => (
                <button
                  key={slide.src}
                  type="button"
                  onClick={() => handleSelectSlide(index)}
                  aria-label={`Show hero image ${index + 1}`}
                  className={`h-2 rounded-full transition-all duration-500 ${
                    index === activeSlide
                      ? 'w-5 bg-white'
                      : 'w-2 bg-white/45 hover:bg-white/80'
                  }`}
                />
              ))}
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="mb-1.5 text-[10px] font-medium tracking-[0.22em] text-white/85 uppercase sm:mb-2 sm:tracking-[0.24em]"
            >
              Al Hashimi Pearls · Fine Jewellery
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
              className="font-editorial text-[29px] leading-[1.1] font-normal tracking-[-0.01em] text-balance sm:text-[42px] lg:text-[48px]"
            >
              The Art of Exceptional Jewellery
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
              className="mt-2.5 max-w-md text-[12.5px] leading-[1.6] font-light text-white/90 sm:mt-3 sm:text-[14px] sm:leading-[1.65]"
            >
              Discover a world of exquisite craftsmanship, extraordinary gemstones and timeless
              elegance, where every creation tells its own story.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.46, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 sm:mt-6"
            >
              <motion.button
                type="button"
                whileHover={{ y: -1.5 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                onClick={onExploreCollections}
                className="bg-[#1A1A1A]/90 px-6 py-2.5 text-[10px] font-medium tracking-[0.2em] text-white uppercase transition-colors hover:bg-black sm:px-7 sm:py-3 sm:text-[11px]"
              >
                Explore Collections
              </motion.button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
