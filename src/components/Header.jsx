import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  Globe,
  Mail,
  Menu,
  Minus,
  Phone,
  Plus,
  Search,
  X,
} from 'lucide-react';
import { COMPANY, MEGA_MENUS, REGIONS } from '../data/siteContent';

const MENU_ORDER = [
  'Products & Systems',
  'Engineering & CAD',
  'Specs & Compliance',
  'Resources',
];

const TICKER_ITEMS = [
  { brand: true },
  { text: 'PE stamping in all 50 states' },
  { text: 'Structural calculations' },
  { text: 'Shop drawings' },
  { text: 'BIM & 3D modeling' },
  { text: 'Steel mold design' },
  { text: 'CAD/CAM integration' },
  { text: '3D product animations' },
];

export default function Header({
  activeRegion,
  onSelectRegion,
  onOpenQuote,
  onQuickSearch,
  onSelectCategory,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const [regionOpen, setRegionOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const [searchValue, setSearchValue] = useState('');
  const topRef = useRef(null);
  const navRef = useRef(null);
  const searchInputRef = useRef(null);
  const closeMenuTimerRef = useRef(null);

  const cancelCloseMenu = () => {
    if (closeMenuTimerRef.current) {
      window.clearTimeout(closeMenuTimerRef.current);
      closeMenuTimerRef.current = null;
    }
  };

  const handleMenuEnter = (title) => {
    cancelCloseMenu();
    setOpenMenu(title);
    setRegionOpen(false);
    setSearchOpen(false);
  };

  const handleMenuLeave = () => {
    cancelCloseMenu();
    closeMenuTimerRef.current = window.setTimeout(() => {
      setOpenMenu(null);
    }, 140);
  };

  useEffect(() => () => cancelCloseMenu(), []);

  const orderedMenus = MENU_ORDER.map((t) => MEGA_MENUS.find((m) => m.title === t)).filter(Boolean);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchOpen]);

  useEffect(() => {
    const onClickOutside = (e) => {
      const inTop = topRef.current && topRef.current.contains(e.target);
      const inNav = navRef.current && navRef.current.contains(e.target);
      if (!inTop && !inNav) {
        setOpenMenu(null);
        setRegionOpen(false);
        setSearchOpen(false);
      }
    };
    const onEsc = (e) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setRegionOpen(false);
        setSearchOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    window.addEventListener('keydown', onEsc);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      window.removeEventListener('keydown', onEsc);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const q = searchValue.trim();
    if (q) {
      onQuickSearch(q);
      setSearchOpen(false);
      setMobileOpen(false);
    }
  };

  return (
    <>
      {/* TIER 1 & 2: Full-bleed horizontal ticker + Dark navy utility bar */}
      <header ref={topRef} className="relative z-[55] w-full font-sans">
        {/* TIER 1: Full-width auto-scrolling horizontal marquee bar (no pause/play button) */}
        <div
          aria-label="Precast Engineers capabilities marquee"
          className="relative w-full h-8 bg-[#F4F7FB] border-b border-[#00317e]/8 overflow-hidden flex items-center"
        >
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#F4F7FB] to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#F4F7FB] to-transparent" />

          <div className="pe-top-ticker">
            {[0, 1, 2, 3].map((copyIdx) => (
              <div
                key={copyIdx}
                aria-hidden={copyIdx > 0}
                className="flex items-center shrink-0 pr-5"
              >
                {TICKER_ITEMS.map((item, idx) => (
                  <span
                    key={`${copyIdx}-${idx}`}
                    className="inline-flex items-center text-[0.75rem] leading-none whitespace-nowrap"
                  >
                    {item.brand ? (
                      <span className="font-bold tracking-[-0.01em]">
                        <span className="text-[#00317e]">Precast </span>
                        <span className="text-[#006EF1]">Engineers</span>
                      </span>
                    ) : (
                      <span className="font-normal text-[#00317e]">{item.text}</span>
                    )}
                    <span
                      aria-hidden="true"
                      className="mx-5 text-[0.6875rem] font-bold tracking-[-0.1em] text-[#006EF1] select-none"
                    >
                      //
                    </span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* TIER 2: Deep Navy Utility Bar */}
        <div className="w-full h-9 bg-[#002561] text-white">
          <div className="max-w-[90rem] mx-auto px-5 sm:px-8 md:px-[5.5rem] h-full flex items-center justify-between gap-4 text-[0.75rem] font-normal">
            <div className="flex items-center gap-4 min-w-0">
              <a
                href={`mailto:${COMPANY.email}`}
                className="inline-flex items-center gap-2 text-white/90 hover:text-white transition-colors truncate"
              >
                <Mail className="w-3.5 h-3.5 text-white/80 shrink-0" />
                <span className="hidden sm:inline">{COMPANY.email}</span>
                <span className="sm:hidden">Email Desk</span>
              </a>
              <span aria-hidden="true" className="hidden sm:block h-3.5 w-[1px] bg-white/25 shrink-0" />
              <a
                href={COMPANY.phoneHref}
                className="hidden sm:inline-flex items-center gap-2 text-white/90 hover:text-white transition-colors whitespace-nowrap"
              >
                <Phone className="w-3.5 h-3.5 text-white/80 shrink-0" />
                {COMPANY.phone}
              </a>
            </div>

            <div className="flex items-center gap-4 sm:gap-5 shrink-0">
              <nav aria-label="Quick links" className="hidden sm:flex items-center gap-5">
                <a
                  href="#precast-products"
                  className="text-white/90 hover:text-white transition-colors whitespace-nowrap"
                >
                  Catalog
                </a>
                <a
                  href="#calendar-flipbook"
                  className="text-white/90 hover:text-white transition-colors whitespace-nowrap"
                >
                  Calendar
                </a>
                <a
                  href="#flipbook"
                  className="text-white/90 hover:text-white transition-colors whitespace-nowrap"
                >
                  Flipbook
                </a>
              </nav>

              <span aria-hidden="true" className="hidden sm:block h-3.5 w-[1px] bg-white/25 shrink-0" />

              {/* Region selector */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setRegionOpen((v) => !v);
                    setOpenMenu(null);
                    setSearchOpen(false);
                  }}
                  className="inline-flex items-center gap-1.5 text-white/90 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Globe className="w-3.5 h-3.5 text-white/85 shrink-0" />
                  <span>{activeRegion.label}</span>
                  <ChevronDown className={`w-3 h-3 transition-transform ${regionOpen ? 'rotate-180' : ''}`} />
                </button>

                {regionOpen && (
                  <div className="absolute right-0 top-full mt-2.5 w-64 bg-white text-[#00317e] border border-[#00317e]/12 rounded-[0.25rem] shadow-[0_0.75rem_2rem_rgba(0,49,126,0.16)] z-50 overflow-hidden">
                    <div className="px-3.5 py-2 bg-[#002561] text-white text-[0.625rem] font-semibold uppercase tracking-[0.16em]">
                      Select Region &amp; Standards
                    </div>
                    {REGIONS.map((reg) => {
                      const active = reg.code === activeRegion.code;
                      return (
                        <button
                          key={reg.code}
                          type="button"
                          onClick={() => {
                            onSelectRegion(reg);
                            setRegionOpen(false);
                          }}
                          className={`w-full px-3.5 py-2.5 text-left flex items-center justify-between transition-colors cursor-pointer ${
                            active ? 'bg-[#F0F6FF] text-[#006EF1]' : 'hover:bg-[#F4F8FC]'
                          }`}
                        >
                          <div>
                            <div className="text-xs font-semibold">{reg.label}</div>
                            <div className="text-[0.6875rem] text-[#5B6E82]">{reg.standards}</div>
                          </div>
                          <span
                            className={`px-1.5 py-0.5 text-[0.625rem] font-semibold rounded-[0.125rem] ${
                              active ? 'bg-[#006EF1] text-white' : 'bg-[#00317e]/10 text-[#00317e]'
                            }`}
                          >
                            {reg.code}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* TIER 3: Sticky White Primary Navigation Bar */}
      <div
        ref={navRef}
        className={`sticky top-0 z-50 w-full font-sans bg-white/98 backdrop-blur-sm border-b border-[#00317e]/10 transition-shadow ${
          scrolled ? 'shadow-[0_0.25rem_1.25rem_rgba(0,49,126,0.08)]' : ''
        }`}
      >
        <div className="relative max-w-[90rem] mx-auto px-5 sm:px-8 md:px-[5.5rem] h-[4.5rem] flex items-center justify-between gap-5">
          {/* Logo */}
          <a href="#hero" className="flex items-center shrink-0">
            <img
              src="/images/logo.png"
              alt="Precast Engineers — Empowering Precasters"
              className="h-12 sm:h-[3.35rem] w-auto object-contain"
            />
          </a>

          {/* Primary Mega-Menu Links */}
          <nav
            className="hidden md:flex items-center justify-center gap-6 lg:gap-7 h-full flex-1"
            aria-label="Primary navigation"
          >
            {orderedMenus.map((menu) => {
              const isOpen = openMenu === menu.title;
              return (
                <div
                  key={menu.title}
                  className="relative h-full flex items-center"
                  onMouseEnter={() => handleMenuEnter(menu.title)}
                  onMouseLeave={handleMenuLeave}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => {
                      cancelCloseMenu();
                      setOpenMenu(isOpen ? null : menu.title);
                      setRegionOpen(false);
                      setSearchOpen(false);
                    }}
                    className={`h-full inline-flex items-center gap-1.5 text-[0.84rem] font-semibold tracking-[-0.01em] transition-colors cursor-pointer whitespace-nowrap ${
                      isOpen ? 'text-[#006EF1]' : 'text-[#00317e] hover:text-[#006EF1]'
                    }`}
                  >
                    <span>{menu.title}</span>
                    <ChevronDown className={`w-3.5 h-3.5 stroke-[2] transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {isOpen && (
                    <div className="absolute left-0 top-full w-[24rem] bg-white border border-[#00317e]/10 rounded-b-[0.25rem] shadow-[0_0.875rem_2.25rem_rgba(0,49,126,0.14)] z-50 p-3">
                      <div className="text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-[#006EF1] px-2.5 pb-2 mb-1 border-b border-[#00317e]/8">
                        {menu.title}
                      </div>
                      <div className="grid grid-cols-1 gap-0.5">
                        {menu.links.map((item) => (
                          <a
                            key={item.label}
                            href={item.href}
                            onClick={() => {
                              if (item.category && onSelectCategory) onSelectCategory(item.category);
                              setOpenMenu(null);
                            }}
                            className="group flex items-start justify-between gap-3 p-2.5 rounded-[0.2rem] hover:bg-[#F4F8FC] transition-colors"
                          >
                            <div>
                              <div className="text-[0.8125rem] font-semibold text-[#00317e] group-hover:text-[#006EF1] transition-colors">
                                {item.label}
                              </div>
                              <div className="text-xs text-[#5B6E82] mt-0.5">{item.desc}</div>
                            </div>
                            <ArrowUpRight className="w-4 h-4 text-[#00317e]/40 group-hover:text-[#006EF1] shrink-0 mt-0.5" />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}

            <a
              href="#contact"
              className="text-[0.84rem] font-semibold tracking-[-0.01em] text-[#00317e] hover:text-[#006EF1] transition-colors whitespace-nowrap"
            >
              Contact
            </a>
          </nav>

          {/* Right Actions: Hairline divider + Search icon + Request a quote button */}
          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            <span aria-hidden="true" className="hidden md:block h-5 w-[1px] bg-[#00317e]/12 shrink-0" />

            <button
              type="button"
              onClick={() => {
                setSearchOpen((v) => !v);
                setOpenMenu(null);
                setRegionOpen(false);
              }}
              aria-label="Search precast catalog"
              className="hidden sm:inline-flex items-center justify-center w-9 h-9 text-[#00317e] hover:text-[#006EF1] transition-colors cursor-pointer"
            >
              {searchOpen ? <X className="w-[1.1rem] h-[1.1rem]" /> : <Search className="w-[1.1rem] h-[1.1rem] stroke-[1.9]" />}
            </button>

            <button
              type="button"
              onClick={() => onOpenQuote(null)}
              className="inline-flex items-center gap-2 h-10 px-4 sm:px-5 bg-[#006EF1] hover:bg-[#0054BC] text-white rounded-[0.2rem] text-[0.8125rem] font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Request a quote</span>
              <ArrowUpRight className="w-4 h-4 stroke-[1.8]" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="md:hidden inline-flex items-center justify-center w-9 h-9 bg-[#002561] text-white hover:bg-[#006EF1] rounded-[0.2rem] transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>

          {/* Expandable Search Panel */}
          {searchOpen && (
            <form
              onSubmit={handleSearchSubmit}
              className="hidden sm:flex items-center gap-2 absolute right-5 sm:right-8 md:right-[5.5rem] top-full mt-2 w-[22rem] bg-white border border-[#00317e]/15 rounded-[0.25rem] shadow-[0_0.75rem_2rem_rgba(0,49,126,0.14)] p-2 z-50"
            >
              <Search className="w-4 h-4 text-[#5B6E82] ml-1.5 shrink-0" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                placeholder="Search units, ASTM, DOT..."
                className="flex-1 bg-transparent text-sm text-[#00317e] placeholder:text-[#7E8FA2] focus:outline-none"
                aria-label="Search precast catalog and specs"
              />
              <button
                type="submit"
                className="h-8 px-3 rounded-[0.2rem] bg-[#002561] hover:bg-[#006EF1] text-white text-xs font-medium transition-colors cursor-pointer"
              >
                Search
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Mobile slide-over drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[120] md:hidden font-sans">
          <div
            className="absolute inset-0 bg-[#00173d]/70 backdrop-blur-[0.125rem]"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute right-0 top-0 bottom-0 w-full max-w-sm bg-white flex flex-col shadow-2xl">
            <div className="bg-[#002561] text-white p-4 flex items-center justify-between">
              <img
                src="/images/logo-light.png"
                alt="Precast Engineers"
                className="h-11 w-auto object-contain"
              />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="w-9 h-9 flex items-center justify-center bg-white/10 hover:bg-[#006EF1] rounded-[0.2rem] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSearchSubmit} className="p-4 bg-[#F4F7FB]">
              <div className="flex bg-white border border-[#00317e]/12 rounded-[0.2rem] overflow-hidden">
                <input
                  type="text"
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                  placeholder="Search units, ASTM, DOT..."
                  className="flex-1 px-3 py-2 text-xs text-[#00317e] placeholder:text-[#7E8FA2] focus:outline-none"
                />
                <button type="submit" className="px-3 bg-[#002561] text-white">
                  <Search className="w-4 h-4" />
                </button>
              </div>
            </form>

            <div className="flex-1 overflow-y-auto divide-y divide-[#00317e]/8">
              {orderedMenus.map((menu) => {
                const expanded = mobileExpanded === menu.title;
                return (
                  <div key={menu.title}>
                    <button
                      type="button"
                      onClick={() => setMobileExpanded(expanded ? null : menu.title)}
                      className="w-full px-5 py-3.5 flex items-center justify-between text-sm font-semibold text-[#00317e] hover:bg-[#F4F7FB]"
                    >
                      <span>{menu.title}</span>
                      {expanded ? (
                        <Minus className="w-4 h-4 text-[#006EF1]" />
                      ) : (
                        <Plus className="w-4 h-4 text-[#00317e]" />
                      )}
                    </button>
                    {expanded && (
                      <div className="bg-[#F4F7FB] px-5 pb-3 space-y-1">
                        {menu.links.map((item) => (
                          <a
                            key={item.label}
                            href={item.href}
                            onClick={() => {
                              if (item.category && onSelectCategory) onSelectCategory(item.category);
                              setMobileOpen(false);
                            }}
                            className="block py-2"
                          >
                            <div className="text-xs font-semibold text-[#00317e]">{item.label}</div>
                            <div className="text-[0.6875rem] text-[#5B6E82]">{item.desc}</div>
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              <div className="p-4 space-y-2 bg-white">
                <a
                  href="#precast-products"
                  onClick={() => setMobileOpen(false)}
                  className="block w-full py-2.5 px-4 text-center text-xs font-semibold rounded-[0.2rem] bg-[#002561] text-white"
                >
                  Catalog &amp; Products
                </a>
                <a
                  href="#calendar-flipbook"
                  onClick={() => setMobileOpen(false)}
                  className="block w-full py-2.5 px-4 text-center text-xs font-semibold rounded-[0.2rem] border border-[#00317e]/15 bg-[#F4F8FC] text-[#00317e]"
                >
                  Calendar Catalog (15 Sheets)
                </a>
                <a
                  href="#flipbook"
                  onClick={() => setMobileOpen(false)}
                  className="block w-full py-2.5 px-4 text-center text-xs font-semibold text-[#00317e]"
                >
                  Digital Flipbook Catalog
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenQuote(null);
                  }}
                  className="block w-full py-2.5 px-4 text-center text-xs font-semibold rounded-[0.2rem] bg-[#006EF1] text-white"
                >
                  Request a quote
                </button>
              </div>
            </div>

            <div className="p-4 bg-[#002561] text-white text-xs space-y-1">
              <div className="text-white/60 uppercase tracking-widest text-[0.625rem]">Region Code</div>
              <div className="font-semibold">{activeRegion.label} — {activeRegion.standards}</div>
              <div className="text-white/75 pt-0.5">{COMPANY.phone}</div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
