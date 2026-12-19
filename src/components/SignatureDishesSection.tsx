import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface SignatureDish {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  description: string;
  tags: string[];
  image: string;
  imageAlt: string;
  menuTabId: string;
  cardClass: string;
  eyebrowClass: string;
  descClass: string;
  tagClass: string;
  ctaClass: string;
}

const SIGNATURE_DISHES: SignatureDish[] = [
  {
    id: 'sig-steamed',
    index: '01',
    eyebrow: 'STEAMER COUNTER',
    title: 'Steamed Momos',
    description:
      'Hand-pleated Veg, Soya, and Paneer momos steamed fresh to order until tender, paired with HACHI’s fiery chilli-garlic chutney.',
    tags: ['VEG', 'SOYA', 'PANEER'],
    image: '/images/hero-momos.jpg',
    imageAlt: 'Freshly steamed momos in a bamboo steamer with red chilli-garlic chutney',
    menuTabId: 'momos',
    cardClass: 'bg-[#F2E5CE] text-espresso border border-espresso/12',
    eyebrowClass: 'text-terracotta',
    descClass: 'text-secondary',
    tagClass: 'border-espresso/20 text-espresso/80 bg-cream/70',
    ctaClass: 'bg-espresso text-cream hover:bg-terracotta',
  },
  {
    id: 'sig-ramen',
    index: '02',
    eyebrow: 'HACHI NOODLE BOWLS',
    title: 'Ramen',
    description:
      'Rich, simmering broth bowls—Veg Ramen, Ginger Ramen, Korean Ramen, and Cheese Ramen—topped with sweet corn, crisp capsicum, and scallions.',
    tags: ['VEG RAMEN', 'GINGER', 'KOREAN'],
    image: '/images/real/ramen-bowl.jpg',
    imageAlt: 'Steaming HACHI ramen bowl with corn, carrots, capsicum, and spring onions',
    menuTabId: 'ramen',
    cardClass: 'bg-terracotta text-cream border border-cream/10',
    eyebrowClass: 'text-cream/85',
    descClass: 'text-cream/90',
    tagClass: 'border-cream/30 text-cream bg-cream/10',
    ctaClass: 'bg-cream text-espresso hover:bg-amber hover:text-cream',
  },
  {
    id: 'sig-tandoori',
    index: '03',
    eyebrow: 'SMOKY & SPICED',
    title: 'Tandoori Momos',
    description:
      'Marinated in spiced curd and roasted for a warm smoky char, finished with crisp onion rings and fresh mint-coriander chutney.',
    tags: ['SMOKY CHAR', 'MINT CHUTNEY', 'SPICED'],
    image: '/images/tandoori-momos.jpg',
    imageAlt: 'Smoky charred tandoori momos with mint chutney and onion rings',
    menuTabId: 'momos',
    cardClass: 'bg-olive text-cream border border-cream/10',
    eyebrowClass: 'text-cream/85',
    descClass: 'text-cream/90',
    tagClass: 'border-cream/30 text-cream bg-cream/10',
    ctaClass: 'bg-cream text-espresso hover:bg-espresso hover:text-cream',
  },
];

interface SignatureCardProps {
  dish: SignatureDish;
  idx: number;
  total: number;
  scrollYProgress: ReturnType<typeof useScroll>['scrollYProgress'];
  onExploreCategory: (tabId: string) => void;
}

const StickyDishCard: React.FC<SignatureCardProps> = ({
  dish,
  idx,
  total,
  scrollYProgress,
  onExploreCategory,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const targetScale = 1 - (total - 1 - idx) * 0.04;
  const start = idx / total;
  const scale = useTransform(scrollYProgress, [start, 1], [1, targetScale]);

  return (
    <div
      className="sticky"
      style={{
        top: `${76 + idx * 16}px`,
      }}
    >
      <motion.article
        style={shouldReduceMotion ? undefined : { scale }}
        className={`rounded-[24px] sm:rounded-[28px] p-5 sm:p-10 lg:p-12 shadow-[0_20px_50px_rgba(48,32,21,0.16)] origin-top ${dish.cardClass}`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-10 items-center">
          {/* Left Text */}
          <div className="lg:col-span-7 space-y-3 sm:space-y-5">
            <span
              className={`inline-block text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em] ${dish.eyebrowClass}`}
            >
              {dish.index} / {dish.eyebrow}
            </span>

            <h3 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.02em]">
              {dish.title}
            </h3>

            <p className={`max-w-lg text-sm sm:text-lg leading-relaxed ${dish.descClass}`}>
              {dish.description}
            </p>

            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              {dish.tags.map((tag) => (
                <span
                  key={tag}
                  className={`rounded-full border px-2.5 sm:px-3.5 py-0.5 sm:py-1 text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.14em] ${dish.tagClass}`}
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="pt-1 sm:pt-2">
              <button
                type="button"
                onClick={() => onExploreCategory(dish.menuTabId)}
                className={`inline-flex items-center gap-2 rounded-full px-5 sm:px-6 py-2.5 sm:py-3 text-xs font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer ${dish.ctaClass}`}
              >
                <span>Explore Menu</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right Arched Food Photo */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-t-[80px] sm:rounded-t-[130px] rounded-b-[16px] sm:rounded-b-[20px] aspect-[16/10] lg:aspect-[4/3.3] bg-espresso/10 shadow-inner">
              <img
                src={dish.image}
                alt={dish.imageAlt}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
};

interface SignatureDishesSectionProps {
  onExploreCategory: (tabId: string) => void;
}

export const SignatureDishesSection: React.FC<SignatureDishesSectionProps> = ({
  onExploreCategory,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  return (
    <section
      id="popular"
      className="scroll-mt-20 py-14 sm:py-24 px-4 sm:px-8 lg:px-12 border-t border-espresso/10"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-9 sm:mb-12">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-terracotta mb-2">
              Signature Dishes
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-[-0.02em] text-espresso">
              Made to Make You{' '}
              <span className="italic font-medium text-terracotta">Crave More.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm sm:text-base text-secondary leading-relaxed">
            Discover the flavours everyone comes back for.
          </p>
        </div>

        {/* Sticky Stacked Overlapping Scroll Cards (Mobile & Desktop) */}
        <div ref={containerRef} className="space-y-10 sm:space-y-14 lg:space-y-16 pb-10 sm:pb-12">
          {SIGNATURE_DISHES.map((dish, idx) => (
            <StickyDishCard
              key={dish.id}
              dish={dish}
              idx={idx}
              total={SIGNATURE_DISHES.length}
              scrollYProgress={scrollYProgress}
              onExploreCategory={onExploreCategory}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
