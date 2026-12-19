import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { STORY_SLIDES } from '../data/hachiData';

const SLIDE_DURATION_MS = 4000;

export const OurStorySection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const shouldReduceMotion = useReducedMotion();

  const currentSlide = STORY_SLIDES[activeIndex];

  // Preload all story background images to prevent blank frames or flashing
  useEffect(() => {
    STORY_SLIDES.forEach((slide) => {
      const img = new Image();
      img.src = slide.image;
    });
  }, []);

  // Single managed 4-second interval
  useEffect(() => {
    if (isHovered) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % STORY_SLIDES.length);
    }, SLIDE_DURATION_MS);

    return () => window.clearInterval(timer);
  }, [isHovered]);

  return (
    <section
      id="story"
      className="scroll-mt-20 pt-14 sm:pt-20 border-t border-espresso/10 bg-cream"
    >
      {/* Editorial Section Heading Above Slideshow */}
      <div className="w-full px-5 sm:px-8 lg:px-14 pb-8 sm:pb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-terracotta mb-2">
            Our Story
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-[-0.02em] text-espresso">
            The HACHI{' '}
            <span className="italic font-medium text-terracotta">Story.</span>
          </h2>
        </div>
        <p className="max-w-sm text-sm sm:text-base text-secondary leading-relaxed md:text-right">
          Crafted fresh in Gwalior — warm moments, bold flavours, and everyday comfort.
        </p>
      </div>

      {/* Full-Width Edge-to-Edge Background Slideshow */}
      <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="relative w-full min-h-[460px] sm:min-h-[540px] lg:min-h-[600px] overflow-hidden flex items-end lg:items-center bg-espresso"
      >
        <div className="absolute inset-0 z-0 overflow-hidden">
          <AnimatePresence initial={false}>
            <motion.div
              key={currentSlide.id}
              initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 1.01 }}
              animate={{ opacity: 1, scale: shouldReduceMotion ? 1 : 1.07 }}
              exit={{ opacity: 0 }}
              transition={{
                opacity: { duration: 1.2, ease: 'easeInOut' },
                scale: { duration: 4.8, ease: 'easeOut' },
              }}
              className="absolute inset-0"
            >
              <img
                src={currentSlide.image}
                alt={currentSlide.imageAlt}
                className="w-full h-full object-cover object-center"
                loading={activeIndex === 0 ? 'eager' : 'lazy'}
              />
            </motion.div>
          </AnimatePresence>

          {/* Warm Dark Gradient Overlays for Readable Typography */}
          <div
            className="hidden lg:block absolute inset-0 bg-gradient-to-r from-espresso/88 via-espresso/58 to-espresso/20"
            aria-hidden="true"
          />
          <div
            className="lg:hidden absolute inset-0 bg-gradient-to-t from-espresso/92 via-espresso/60 to-espresso/25"
            aria-hidden="true"
          />
        </div>

        {/* Synchronized Story Text Overlay (No eyebrow label, no controls) */}
        <div className="relative z-10 w-full px-5 sm:px-8 lg:px-14 py-14 sm:py-20">
          <div className="max-w-2xl min-h-[160px] sm:min-h-[180px] flex flex-col justify-end lg:justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide.id}
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-4"
              >
                <h3 className="font-serif text-3xl sm:text-5xl lg:text-[3.4rem] font-bold leading-[1.06] tracking-[-0.02em] text-cream">
                  {currentSlide.title}
                </h3>

                <p className="max-w-xl text-sm sm:text-base lg:text-lg leading-relaxed text-cream/90">
                  {currentSlide.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
