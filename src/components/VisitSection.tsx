import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Clock, MapPin, MessageCircle } from 'lucide-react';
import { SHOP_INFO } from '../data/hachiData';
import {
  BotanicalHangingLeaves,
  HangingLantern,
  ToriiAndFujiSketch,
} from './JapaneseDecorations';

interface VisitSectionProps {
  onOrderClick: (itemLabel?: string) => void;
}

export const VisitSection: React.FC<VisitSectionProps> = ({ onOrderClick }) => {
  return (
    <section
      id="visit"
      className="scroll-mt-20 relative py-16 sm:py-24 px-5 sm:px-8 lg:px-12 border-t border-espresso/10 overflow-hidden"
    >
      {/* Left Lantern & Leaves + Right Torii & Fuji */}
      <div className="hidden xl:block pointer-events-none absolute top-0 left-2 w-24">
        <HangingLantern className="w-full h-auto" />
      </div>
      <BotanicalHangingLeaves className="hidden xl:block pointer-events-none absolute bottom-4 left-4 w-16 opacity-75" />
      <ToriiAndFujiSketch className="hidden xl:block pointer-events-none absolute bottom-2 right-4 w-44 opacity-80" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55 }}
        className="mx-auto max-w-6xl relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center"
      >
        {/* Left Heading */}
        <div className="lg:col-span-4 space-y-3">
          <h2 className="font-serif text-4xl sm:text-5xl font-bold tracking-[-0.02em] text-espresso">
            Visit HACHI
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-secondary">
            Drop by, grab your favourites and experience the HACHI vibe in person.
          </p>
        </div>

        {/* Center 3 Info Areas */}
        <div className="lg:col-span-4 space-y-5">
          <div className="flex items-start gap-3.5">
            <span className="w-9 h-9 rounded-full bg-beige flex items-center justify-center text-terracotta shrink-0">
              <MapPin className="w-4 h-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-espresso">
                Location
              </p>
              <p className="text-sm text-secondary mt-0.5">
                {SHOP_INFO.city} ({SHOP_INFO.addressNote})
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <span className="w-9 h-9 rounded-full bg-beige flex items-center justify-center text-terracotta shrink-0">
              <Clock className="w-4 h-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-espresso">
                Opening Hours
              </p>
              <p className="text-sm text-secondary mt-0.5">{SHOP_INFO.hours}</p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <span className="w-9 h-9 rounded-full bg-beige flex items-center justify-center text-terracotta shrink-0">
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-espresso">
                Contact / Order
              </p>
              <p className="text-sm text-secondary mt-0.5">
                WhatsApp inquiry · {SHOP_INFO.instagramHandle}
              </p>
            </div>
          </div>
        </div>

        {/* Right Beige Map Card + Action Buttons */}
        <div className="lg:col-span-4">
          <div className="rounded-2xl bg-beige/70 border border-espresso/12 p-6 space-y-3.5 relative overflow-hidden">
            {/* Subtle Map Road Grid Decoration */}
            <div
              className="pointer-events-none absolute inset-0 opacity-25"
              aria-hidden="true"
            >
              <svg viewBox="0 0 300 180" className="w-full h-full">
                <path
                  d="M0 40 L300 90 M60 0 L120 180 M210 0 L170 180"
                  stroke="#62503D"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
              </svg>
            </div>

            <div className="relative z-10 flex items-center justify-center pb-2">
              <span className="w-10 h-10 rounded-full bg-terracotta text-cream flex items-center justify-center shadow-md">
                <MapPin className="w-5 h-5" aria-hidden="true" />
              </span>
            </div>

            <a
              href={SHOP_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 w-full inline-flex items-center justify-center gap-2 rounded-full bg-espresso px-5 py-3 text-xs font-semibold text-cream hover:bg-terracotta transition-colors"
            >
              <span>View on Google Maps</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => onOrderClick()}
              className="relative z-10 w-full inline-flex items-center justify-center gap-2 rounded-full bg-amber px-5 py-3 text-xs font-semibold text-cream hover:bg-terracotta transition-colors cursor-pointer"
            >
              <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="lg:hidden">Order on WhatsApp</span>
              <span className="hidden lg:inline">Order Now</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
