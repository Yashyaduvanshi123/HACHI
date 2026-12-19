import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, MessageCircle, Star } from 'lucide-react';
import { MENU_CARDS, MENU_CATEGORIES } from '../data/hachiData';
import { AnimatedCherryBlossomBranch, SeigaihaWaves } from './JapaneseDecorations';

interface MenuCategoryPageProps {
  categoryId: string;
  onBack: () => void;
  onSelectCategory: (id: string) => void;
  onOrderClick: (itemLabel?: string) => void;
}

export const MenuCategoryPage: React.FC<MenuCategoryPageProps> = ({
  categoryId,
  onBack,
  onSelectCategory,
  onOrderClick,
}) => {
  const card = MENU_CARDS.find((c) => c.menuTabId === categoryId) ?? MENU_CARDS[0];
  const category =
    MENU_CATEGORIES.find((c) => c.id === categoryId) ?? MENU_CATEGORIES[0];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [categoryId]);

  return (
    <motion.div
      key={category.id}
      initial={{ opacity: 0, y: 24, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 16, scale: 0.99 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="relative min-h-screen bg-cream pt-24 pb-20 px-5 sm:px-8 lg:px-12 overflow-hidden"
    >
      {/* Subtle Corner Botanical */}
      <AnimatedCherryBlossomBranch className="pointer-events-none absolute -top-2 -left-3 w-40 sm:w-56 opacity-75 z-0" />

      <div className="mx-auto max-w-5xl relative z-10 space-y-10">
        {/* Back Button + Category Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 rounded-full border border-espresso/25 bg-cream px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-espresso hover:border-terracotta hover:text-terracotta transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Home</span>
          </button>

          <div className="flex flex-wrap gap-2">
            {MENU_CATEGORIES.map((cat) => {
              const active = cat.id === category.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onSelectCategory(cat.id)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-espresso text-cream'
                      : 'bg-beige/70 text-espresso/80 hover:bg-beige'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Animated Category Hero Banner */}
        <motion.div
          layoutId={`menu-card-${card.id}`}
          className={`rounded-[28px] overflow-hidden shadow-[0_22px_55px_rgba(48,32,21,0.16)] grid grid-cols-1 md:grid-cols-12 ${card.bgClass}`}
        >
          <div className="md:col-span-6 h-64 sm:h-80 md:h-auto overflow-hidden">
            <img
              src={card.image}
              alt={card.imageAlt}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="md:col-span-6 p-7 sm:p-10 text-cream flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-cream/80">
                  HACHI Menu
                </span>
                <SeigaihaWaves className="w-16 opacity-40" />
              </div>
              <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-[-0.02em]">
                {category.label}
              </h1>
              <p className="text-sm sm:text-base text-cream/90 leading-relaxed">
                {category.subtitle}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOrderClick(category.label)}
              className="self-start inline-flex items-center gap-2 rounded-full bg-cream px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-espresso hover:bg-amber hover:text-cream transition-colors cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Order {category.label}</span>
            </button>
          </div>
        </motion.div>

        {/* Detailed Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {category.items.map((item, idx) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="rounded-2xl bg-cream border border-espresso/12 p-6 shadow-xs flex flex-col justify-between gap-4 hover:border-terracotta/45 transition-colors"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="font-serif text-xl sm:text-2xl font-semibold text-espresso">
                      {item.name}
                    </h2>
                    {item.isBestSeller && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-terracotta/12 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.1em] text-terracotta">
                        <Star className="w-3 h-3 fill-terracotta" aria-hidden="true" />
                        <span>Best Seller</span>
                      </span>
                    )}
                  </div>
                  <span className="shrink-0 rounded-full bg-beige px-3.5 py-1 text-xs font-bold text-espresso">
                    {item.priceLabel}
                  </span>
                </div>
                <p className="mt-2 text-sm text-secondary leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-espresso/10">
                <div className="flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-espresso/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-secondary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => onOrderClick(item.name)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-amber/15 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.1em] text-terracotta hover:bg-amber hover:text-cream transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Order</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
