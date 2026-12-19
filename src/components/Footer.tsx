import React from 'react';
import { Camera, MessageCircle } from 'lucide-react';
import { SHOP_INFO } from '../data/hachiData';
import { HachiLogo } from './HachiLogo';

interface FooterProps {
  onOrderClick: (itemLabel?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOrderClick }) => {
  return (
    <footer className="bg-footer text-cream py-6 px-5 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl flex flex-col md:flex-row items-center justify-between gap-5">
        {/* Left: Light HACHI Logo + Name + Tagline */}
        <div className="flex items-center gap-3.5">
          <HachiLogo variant="light" size="sm" />
          <span className="font-serif text-lg font-semibold tracking-[0.14em] text-cream">
            HACHI
          </span>
          <span className="text-cream/30 hidden sm:inline">|</span>
          <span className="text-xs text-cream/75 hidden sm:inline">
            Momos · Ramen · Street Food
          </span>
        </div>

        {/* Center: Navigation Links */}
        <ul className="flex flex-wrap items-center justify-center gap-5 text-xs text-cream/80">
          <li>
            <a href="#home" className="hover:text-cream transition-colors">
              Home
            </a>
          </li>
          <li>
            <a href="#menu" className="hover:text-cream transition-colors">
              Menu
            </a>
          </li>
          <li>
            <a href="#popular" className="hover:text-cream transition-colors">
              Most Popular
            </a>
          </li>
          <li>
            <a href="#story" className="hover:text-cream transition-colors">
              Our Story
            </a>
          </li>
          <li>
            <a href="#visit" className="hover:text-cream transition-colors">
              Visit Us
            </a>
          </li>
        </ul>

        {/* Right: Instagram & WhatsApp Icons */}
        <div className="flex items-center gap-3">
          <a
            href={SHOP_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`HACHI on Instagram (${SHOP_INFO.instagramHandle})`}
            className="w-8 h-8 rounded-full border border-cream/25 flex items-center justify-center text-cream/85 hover:border-amber hover:text-amber transition-colors"
          >
            <Camera className="w-4 h-4" />
          </a>

          <button
            type="button"
            onClick={() => onOrderClick()}
            aria-label="Order on WhatsApp"
            className="w-8 h-8 rounded-full border border-cream/25 flex items-center justify-center text-cream/85 hover:border-amber hover:text-amber transition-colors cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
};
