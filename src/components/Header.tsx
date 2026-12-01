import React, { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import type { Language, CopyDictionary } from '../data/translations';
import type { ProductCategory } from '../data/products';

export type NavFilter = 'all' | 'new' | ProductCategory;

interface HeaderProps {
  lang: Language;
  copy: CopyDictionary;
  onToggleLang: () => void;
  bagCount: number;
  onOpenBag: () => void;
  activeFilter: NavFilter;
  onSelectNavFilter: (filter: NavFilter) => void;
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  copy,
  onToggleLang,
  bagCount,
  onOpenBag,
  activeFilter,
  onSelectNavFilter,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: NavFilter; label: string }[] = [
    { id: 'new', label: copy.nav.newArrivals },
    { id: 'manteaux', label: copy.nav.outerwear },
    { id: 'maille', label: copy.nav.knitwear },
    { id: 'pantalons', label: copy.nav.trousers },
    { id: 'accessoires', label: copy.nav.accessories },
  ];

  const handleNavClick = (id: NavFilter) => {
    onSelectNavFilter(id);
    setMobileMenuOpen(false);
    const section = document.getElementById('collection');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Slim Top Announcement Bar */}
      <div className="bg-[#181818] text-[#D8B882] py-2 px-4 text-center border-b border-[#2A2621]">
        <p className="text-[11px] sm:text-xs tracking-[0.12em] font-medium truncate">
          {copy.announcement}
        </p>
      </div>

      {/* Sticky Glassmorphism Header */}
      <header className="sticky top-0 z-40 bg-[#F8F6F1]/90 backdrop-blur-md border-b border-[#E6E0D6]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex lg:grid lg:grid-cols-[1fr_auto_1fr] items-center justify-between gap-4 lg:gap-8">
          {/* Left: Mobile Menu Button + Desktop Nav */}
          <div className="flex items-center min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 -ms-2 text-[#181818] hover:text-[#B08D57] transition-colors focus-visible:outline-2 focus-visible:outline-[#B08D57]"
              aria-label="Ouvrir le menu"
            >
              <Menu className="w-5 h-5" />
            </button>

            <nav
              aria-label="Navigation principale"
              className="hidden lg:flex items-center gap-4 xl:gap-5 text-xs xl:text-[13px] font-medium tracking-[0.02em] text-[#6E665F]"
            >
              {navItems.map((item) => {
                const isActive = activeFilter === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`whitespace-nowrap shrink-0 py-1 border-b transition-colors cursor-pointer ${
                      isActive
                        ? 'text-[#181818] border-[#B08D57]'
                        : 'border-transparent hover:text-[#181818] hover:border-[#181818]/30'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Center: DAPPER Editorial Brand Mark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              onSelectNavFilter('all');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-editorial text-2xl sm:text-3xl font-semibold tracking-[0.28em] text-[#181818] whitespace-nowrap shrink-0 ps-[0.28em]"
          >
            DAPPER
          </a>

          {/* Right: FR / عربي Toggle + Bag */}
          <div className="flex items-center justify-end gap-3 sm:gap-4 flex-1 shrink-0">
            <button
              type="button"
              onClick={onToggleLang}
              className="px-2.5 py-1.5 text-xs font-medium tracking-wide border border-[#E6E0D6] bg-white text-[#181818] hover:border-[#B08D57] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              aria-label="Changer la langue FR / عربي"
            >
              {lang === 'fr' ? 'FR / عربي' : 'عربي / FR'}
            </button>

            <button
              type="button"
              onClick={onOpenBag}
              className="relative inline-flex items-center gap-2 px-3 py-1.5 bg-[#181818] text-[#F8F6F1] hover:bg-[#2C2824] transition-colors text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer"
              aria-label={`${copy.nav.bag} (${bagCount})`}
            >
              <ShoppingBag className="w-4 h-4 text-[#D8B882]" />
              <span className="hidden sm:inline">{copy.nav.bag}</span>
              <span
                data-testid="bag-count"
                className="tabular-nums font-semibold text-[#D8B882]"
              >
                {bagCount}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#181818]/45 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative z-10 w-80 max-w-[85vw] bg-[#F8F6F1] h-full border-e border-[#E6E0D6] p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-[#E6E0D6]">
                <span className="font-editorial text-2xl font-semibold tracking-[0.24em] text-[#181818]">
                  DAPPER
                </span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 text-[#181818]"
                  aria-label="Fermer le menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <nav className="mt-6 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => handleNavClick('all')}
                  className="text-start py-3 text-base font-medium text-[#181818] border-b border-[#E6E0D6]/60"
                >
                  {copy.catalog.filterAll}
                </button>
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className="text-start py-3 text-base font-medium text-[#181818] border-b border-[#E6E0D6]/60"
                  >
                    {item.label}
                  </button>
                ))}
              </nav>
            </div>
            <p className="text-xs text-[#6E665F] leading-relaxed">
              {copy.footer.boutiqueAddress}
            </p>
          </div>
        </div>
      )}
    </>
  );
};
