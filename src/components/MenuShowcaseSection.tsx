import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { MENU_CARDS } from '../data/hachiData';
import {
  AnimatedBottomRightLeaves,
  AnimatedCornerPlant,
  CurvedHandwrittenArrow,
} from './JapaneseDecorations';

interface MenuShowcaseSectionProps {
  onOpenCategoryPage: (tabId: string) => void;
}

export const MenuShowcaseSection: React.FC<MenuShowcaseSectionProps> = ({
  onOpenCategoryPage,
}) => {
  return (
    <section
      id="menu"
      className="scroll-mt-20 relative py-14 sm:py-24 px-4 sm:px-8 lg:px-12 border-t border-espresso/10 overflow-hidden"
    >
      {/* Bottom Animated Leaves */}
      <AnimatedCornerPlant className="pointer-events-none absolute bottom-1 left-1 sm:bottom-2 sm:left-3 w-16 sm:w-24 lg:w-28 opacity-65 sm:opacity-80 z-0" />
      <AnimatedBottomRightLeaves className="pointer-events-none absolute bottom-1 right-1 sm:bottom-2 sm:right-3 w-20 sm:w-28 lg:w-32 opacity-65 sm:opacity-80 z-0" />

      <div className="mx-auto max-w-6xl relative z-10">
        {/* Centered Header + Handwritten Annotation */}
        <div className="relative text-center mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em] text-terracotta mb-2.5">
            <span className="h-px w-8 sm:w-10 bg-terracotta/45" aria-hidden="true" />
            <span>Our Menu</span>
            <span className="h-px w-8 sm:w-10 bg-terracotta/45" aria-hidden="true" />
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-[-0.02em] text-espresso">
            What’s on the Table?
          </h2>

          <p className="mt-2.5 text-[11px] sm:text-xs uppercase tracking-[0.14em] text-secondary">
            Tap any card to open full menu &amp; prices
          </p>

          {/* Handwritten Annotation (Desktop) */}
          <div className="hidden md:flex flex-col items-start absolute -top-2 right-4 lg:right-10 rotate-[-4deg] pointer-events-none">
            <p className="font-handwritten text-xl leading-tight text-secondary">
              A little bit of everything
              <br />
              at HACHI!!
            </p>
            <CurvedHandwrittenArrow className="w-14 -ml-4 -mt-1" />
          </div>
        </div>

        {/* 5 Menu Cards in Same Horizontal Line on Mobile & Desktop */}
        <div className="flex lg:grid lg:grid-cols-5 overflow-x-auto lg:overflow-visible snap-x snap-mandatory gap-3 sm:gap-5 pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 no-scrollbar">
          {MENU_CARDS.map((card, idx) => (
            <motion.button
              key={card.id}
              type="button"
              layoutId={`menu-card-${card.id}`}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              onClick={() => onOpenCategoryPage(card.menuTabId)}
              className={`group text-left rounded-xl overflow-hidden shadow-[0_10px_28px_rgba(48,32,21,0.12)] transition-transform duration-300 hover:-translate-y-1.5 cursor-pointer flex flex-col w-[155px] sm:w-[190px] lg:w-auto shrink-0 snap-start min-w-0 ${card.bgClass}`}
            >
              <div className="w-full aspect-[4/3] overflow-hidden bg-espresso/10">
                <img
                  src={card.image}
                  alt={card.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="p-3 sm:p-4 text-cream flex items-end justify-between gap-2 flex-1">
                <div className="min-w-0">
                  <h3 className="font-serif text-base sm:text-xl font-semibold leading-tight">
                    {card.title}
                  </h3>
                  <p className="text-[10px] sm:text-[11px] text-cream/85 mt-1 leading-snug">
                    {card.subtitle}
                  </p>
                </div>
                <span className="shrink-0 w-7 h-7 rounded-full border border-cream/55 flex items-center justify-center group-hover:bg-cream group-hover:text-espresso transition-colors">
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
};
