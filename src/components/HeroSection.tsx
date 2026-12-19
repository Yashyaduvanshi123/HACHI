import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { HachiLogo } from './HachiLogo';
import {
  AnimatedBottomRightLeaves,
  AnimatedCherryBlossomBranch,
  AnimatedCornerPlant,
  AnimatedFloatingLeaves,
  AnimatedRightBreezeLeaves,
  AnimatedTopHangingLeaves,
  SeigaihaWaves,
} from './JapaneseDecorations';

const HERO_SLIDES = [
  {
    src: '/images/hero-momos.jpg',
    alt: 'Steamed momos in a bamboo steamer with fiery red chilli-garlic chutney',
    objectPosition: 'object-center',
  },
  {
    src: '/images/creamy-momos.jpg',
    alt: 'Creamy spiced drizzled momos garnished with toasted sesame and scallions',
    objectPosition: 'object-center',
  },
  {
    src: '/images/tandoori-momos.jpg',
    alt: 'Smoky charred tandoori momos plated with fresh mint chutney and onions',
    objectPosition: 'object-center',
  },
  {
    src: '/images/special-momos.jpg',
    alt: 'Pan-tossed chilli-garlic specialty momos in an artisan ceramic bowl',
    objectPosition: 'object-center',
  },
  {
    src: '/images/fried-momos.jpg',
    alt: 'Golden crispy fried momos served with house chilli and herb dips',
    objectPosition: 'object-center',
  },
];

const SLIDE_INTERVAL_MS = 6000;

export const HeroSection: React.FC = () => {
  const [slideIndex, setSlideIndex] = useState<number>(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    HERO_SLIDES.slice(1).forEach((slide) => {
      const img = new Image();
      img.src = slide.src;
    });

    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, []);

  const scrollToMenu = () => {
    const el = document.getElementById('menu');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const currentSlide = HERO_SLIDES[slideIndex];

  return (
    <section
      id="home"
      className="relative min-h-[600px] lg:min-h-[710px] bg-[#F8EBD5] pt-24 pb-12 sm:pt-28 sm:pb-18 px-4 sm:px-8 lg:px-12 overflow-hidden flex flex-col justify-center"
    >
      {/* Subtle Handmade Paper Texture Overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.18] z-0"
        style={{
          backgroundImage:
            'radial-gradient(rgba(98,80,61,0.18) 0.75px, transparent 0.75px)',
          backgroundSize: '18px 18px',
        }}
        aria-hidden="true"
      />

      {/* Full-Width Cinematic Crossfading Food Background (Desktop & Mobile) */}
      <div className="pointer-events-none absolute inset-0 lg:left-[30%] z-0 overflow-hidden">
        <AnimatePresence initial={false}>
          <motion.div
            key={currentSlide.src}
            initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 1.01 }}
            animate={{ opacity: 1, scale: shouldReduceMotion ? 1 : 1.06 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 2.4, ease: 'easeInOut' },
              scale: { duration: 7.5, ease: 'easeOut' },
            }}
            className="absolute inset-0"
          >
            <img
              src={currentSlide.src}
              alt={currentSlide.alt}
              className={`w-full h-full object-cover ${currentSlide.objectPosition}`}
              loading={slideIndex === 0 ? 'eager' : 'lazy'}
            />
          </motion.div>
        </AnimatePresence>

        {/* Cream Gradient Overlays for Text Readability */}
        <div
          className="hidden lg:block absolute inset-0 bg-gradient-to-r from-[#F8EBD5] via-[#F8EBD5]/78 via-36% to-transparent"
          aria-hidden="true"
        />
        <div
          className="lg:hidden absolute inset-0 bg-gradient-to-b from-[#F8EBD5]/90 via-[#F8EBD5]/72 to-[#F8EBD5]/55"
          aria-hidden="true"
        />
        <div
          className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#F8EBD5]/85 to-transparent"
          aria-hidden="true"
        />
        <div
          className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#F8EBD5]/65 to-transparent"
          aria-hidden="true"
        />
      </div>

      {/* Animated Botanical Decorations (responsive sizing so nothing crowds 320px) */}
      <AnimatedCherryBlossomBranch className="pointer-events-none absolute top-10 sm:-top-2 -left-4 w-28 sm:w-52 lg:w-72 opacity-85 sm:opacity-100 z-20" />
      <AnimatedTopHangingLeaves className="pointer-events-none absolute top-12 sm:top-0 left-16 sm:left-36 w-24 sm:w-44 opacity-80 sm:opacity-100 z-20" />
      <AnimatedRightBreezeLeaves className="pointer-events-none absolute top-16 -right-2 w-20 sm:w-24 lg:w-28 opacity-85 z-20" />
      <AnimatedCornerPlant className="pointer-events-none hidden md:block absolute bottom-3 left-3 w-24 lg:w-28 z-20 opacity-85" />
      <AnimatedBottomRightLeaves className="pointer-events-none hidden sm:block absolute -bottom-2 -right-2 w-32 lg:w-40 z-20 opacity-90" />
      <AnimatedFloatingLeaves />

      {/* Subtle Japanese Wave Patterns */}
      <SeigaihaWaves className="pointer-events-none hidden md:block absolute top-1/2 -left-4 w-28 opacity-45 z-10" />
      <SeigaihaWaves className="pointer-events-none hidden md:block absolute bottom-4 left-6 w-28 opacity-45 z-10" />

      {/* Foreground Content */}
      <div className="mx-auto max-w-7xl w-full relative z-30">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-lg mx-auto lg:mx-0 space-y-4 sm:space-y-5 pt-2 lg:pt-4 lg:pl-8 text-center lg:text-left"
        >
          {/* Original HACHI Logo + Wave Motif */}
          <div className="relative flex items-center justify-center lg:justify-start gap-5">
            <div className="lg:pl-14">
              <HachiLogo variant="espresso" size="lg" />
            </div>
            <SeigaihaWaves className="w-24 opacity-50 hidden sm:block translate-y-4" />
          </div>

          {/* Oversized Bold Serif Headline */}
          <div className="relative inline-block">
            <h1 className="font-serif text-[2.5rem] sm:text-6xl lg:text-[4.35rem] font-bold leading-[1.03] tracking-[-0.02em] text-espresso">
              Little Bites.
              <br />
              Big Comfort.
            </h1>
            <svg
              viewBox="0 0 220 14"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-40 sm:w-56 h-3 mx-auto lg:mx-0 mt-1.5 opacity-80"
              aria-hidden="true"
            >
              <path
                d="M4 9C62 4 148 3 216 8"
                stroke="#B87832"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* Supporting Text */}
          <p className="max-w-md mx-auto lg:mx-0 text-sm sm:text-lg leading-relaxed text-secondary px-2 sm:px-0">
            Momos, ramen and street-food favourites made for good moments.
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
            <button
              type="button"
              onClick={scrollToMenu}
              className="inline-flex items-center gap-2 rounded-full bg-amber px-5 sm:px-6 py-3 text-xs sm:text-sm font-semibold text-cream shadow-sm hover:bg-terracotta transition-colors cursor-pointer min-h-[44px]"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Order Now</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={scrollToMenu}
              className="inline-flex items-center gap-2 rounded-full border border-espresso/45 bg-[#F8EBD5]/90 px-5 sm:px-6 py-3 text-xs sm:text-sm font-semibold text-espresso hover:border-terracotta hover:text-terracotta transition-colors cursor-pointer min-h-[44px]"
            >
              <span>Explore Menu</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* Japanese-inspired Separator */}
          <div className="flex items-center gap-3 pt-2 max-w-[220px] sm:max-w-xs mx-auto lg:mx-0">
            <span className="h-px flex-1 bg-espresso/25" aria-hidden="true" />
            <span className="text-xs tracking-[0.25em] text-secondary/85">ハチ</span>
            <span className="h-px flex-1 bg-espresso/25" aria-hidden="true" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};
