import { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  Globe,
  Mail,
  Menu,
  Phone,
  Plus,
  Minus,
  Search,
  X,
  ArrowUpRight,
  ShieldCheck,
} from 'lucide-react';
import { COMPANY, MEGA_MENUS, REGIONS } from '../data/siteContent';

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
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const [searchValue, setSearchValue] = useState('');
  const topRef = useRef(null);
  const navRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      const rootPx = window.innerWidth >= 768 ? window.innerWidth / 90 : 16;
      setScrolled(window.scrollY > rootPx * 6.25);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    const onClickOutside = (e) => {
      const inTop = topRef.current && topRef.current.contains(e.target);
      const inNav = navRef.current && navRef.current.contains(e.target);
      if (!inTop && !inNav) {
        setOpenMenu(null);
        setRegionOpen(false);
      }
    };
    const onEsc = (e) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setRegionOpen(false);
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
      setMobileOpen(false);
    }
  };

  return (
    <>
      {/* TIER 1 & 2: Normal-flow header top so the hero starts cleanly right below it */}
      <header ref={topRef} className="relative z-[55] bg-white">
        {/* TIER 1: Top Utility Bar */}
        <div className="bg-[#013366] text-white border-b border-white/10">
        <div className="max-w-[90rem] mx-auto px-4 sm:px-6 md:px-8 h-8 flex items-center justify-between gap-4 text-[0.6875rem] font-mono">
          <div className="flex items-center gap-4 min-w-0">
            <a
              href={`mailto:${COMPANY.email}`}
              className="flex items-center gap-1.5 text-white/90 hover:text-white transition-colors truncate"
            >
              <Mail className="w-3.5 h-3.5 text-[#C90B17] shrink-0" />
              <span className="hidden sm:inline">{COMPANY.email}</span>
              <span className="sm:hidden">Email Desk</span>
            </a>
            <span className="hidden md:inline text-white/30">•</span>
            <a
              href={COMPANY.phoneHref}
              className="hidden sm:flex items-center gap-1.5 text-white/90 hover:text-white transition-colors whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-[#C90B17] shrink-0" />
              {COMPANY.phone}
            </a>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <form onSubmit={handleSearchSubmit} className="hidden md:flex items-center bg-[#002247] border border-white/12 rounded-[0.25rem] focus-within:border-white/30 transition-colors">
              <Search className="w-3 h-3 text-white/60 ml-2.5 shrink-0" />
              <input
                type="text"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                placeholder="Search units, ASTM..."
                className="w-40 md:w-48 bg-transparent text-white placeholder:text-white/50 px-2 py-1 text-[0.6875rem] focus:outline-none"
                aria-label="Search precast catalog and specs"
              />
            </form>

            {/* Region selector */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setRegionOpen((v) => !v);
                  setOpenMenu(null);
                }}
                className="flex items-center gap-1.5 px-2.5 py-1 bg-[#002247] hover:bg-[#C90B17] border border-white/12 rounded-[0.25rem] transition-colors cursor-pointer uppercase font-bold tracking-wider"
              >
                <Globe className="w-3 h-3" />
                <span>{activeRegion.code}</span>
                <span className="hidden md:inline text-white/75 font-normal">· {activeRegion.label}</span>
                <ChevronDown className={`w-3 h-3 transition-transform ${regionOpen ? 'rotate-180' : ''}`} />
              </button>

              {regionOpen && (
                <div className="absolute right-0 top-full mt-1.5 w-64 bg-white text-[#013366] border border-[#013366]/10 rounded-[0.375rem] shadow-[0_0.75rem_2rem_rgba(1,51,102,0.14)] z-50 overflow-hidden">
                  <div className="px-3.5 py-2 bg-[#013366] text-white text-[0.625rem] font-bold uppercase tracking-[0.18em]">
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
 active ? 'bg-[#FCEDEE] text-[#C90B17]' : 'hover:bg-[#F0F4F8]'
 }`}
                      >
                        <div>
                          <div className="text-xs font-bold uppercase">{reg.label}</div>
                          <div className="text-[0.625rem] text-[#013366]/70">{reg.standards}</div>
                        </div>
                        <span
                          className={`px-1.5 py-0.5 text-[0.625rem] font-bold ${
 active ? 'bg-[#C90B17] text-white' : 'bg-[#013366]/10 text-[#013366]'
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

      {/* TIER 2: Brand Identity Band (scrolls away naturally with zero layout shift) */}
      <div className="bg-white h-[3.75rem] sm:h-[4.25rem] border-b border-[#013366]/8">
        <div className="max-w-[90rem] mx-auto px-4 sm:px-6 md:px-8 h-full flex items-center justify-between gap-6">
          <a href="#hero" className="flex items-center shrink-0">
            <img
              src="/images/logo.png"
              alt="Precast Engineers — Empowering Precasters"
              className="h-10 sm:h-11 md:h-[3rem] w-auto object-contain"
            />
          </a>

          <div className="hidden md:flex items-center gap-6">
            <div className="text-right leading-tight">
              <div className="font-mono text-[0.625rem] font-bold uppercase tracking-[0.2em] text-[#C90B17]">
                Engineering + Drawings · One Desk
              </div>
              <div className="font-display text-sm md:text-base font-bold uppercase tracking-wide text-[#013366] mt-0.5">
                PE-Stamped · Precaster-Ready Systems
              </div>
              <div className="text-xs text-[#013366]/70">
                Certified precast engineering and production drawings, from one desk.
              </div>
            </div>
            <div className="flex items-center gap-2 bg-[#F4F8FC] border border-[#013366]/10 px-3 py-1.5 rounded-[0.375rem]">
              <ShieldCheck className="w-5 h-5 text-[#C90B17] shrink-0" />
              <div className="leading-tight">
                <div className="font-mono text-[0.625rem] font-bold uppercase text-[#013366]">50-State Seal</div>
                <div className="font-mono text-[0.625rem] text-[#013366]/70">US &amp; Canada DOT</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      </header>

      {/* TIER 3: Sticky Square Primary Mega-Menu Navigation Bar */}
      <div
        ref={navRef}
        className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-[#013366]/10 shadow-[0_0.25rem_1.25rem_rgba(1,51,102,0.05)]"
      >
        <div className="max-w-[90rem] mx-auto px-4 sm:px-6 md:px-8 h-11 sm:h-[2.75rem] flex items-center justify-between gap-2">
          {/* Compact logo appears in navbar once scrolled */}
          <a
            href="#hero"
            className={`items-center shrink-0 transition-all duration-200 ${
 scrolled ? 'flex mr-2' : 'flex md:hidden'
 }`}
          >
            <img
              src="/images/logo.png"
              alt="Precast Engineers"
              className="h-8 sm:h-9 w-auto object-contain"
            />
          </a>

          {/* Desktop square tabs */}
          <nav className="hidden md:flex items-stretch h-full flex-1" aria-label="Primary navigation">
            {MEGA_MENUS.map((menu) => {
              const isOpen = openMenu === menu.title;
              return (
                <div key={menu.title} className="relative flex items-stretch">
                  <button
                    type="button"
                    onClick={() => {
                      setOpenMenu(isOpen ? null : menu.title);
                      setRegionOpen(false);
                    }}
                    className={`px-3.5 md:px-4 h-full flex items-center gap-1.5 font-display text-[0.75rem] font-bold uppercase tracking-wider border-b transition-colors cursor-pointer whitespace-nowrap ${
                      isOpen
                        ? 'border-b-[#C90B17] bg-[#F4F8FC] text-[#C90B17]'
                        : 'border-b-transparent text-[#013366] hover:bg-[#F4F8FC] hover:text-[#C90B17]'
                    }`}
                  >
                    <span>{menu.title}</span>
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {isOpen && (
                    <div className="absolute left-0 top-full mt-1 w-[26.25rem] bg-white border border-[#013366]/10 rounded-[0.375rem] shadow-[0_0.875rem_2.25rem_rgba(1,51,102,0.14)] z-50 p-3.5">
                      <div className="font-mono text-[0.625rem] font-bold uppercase tracking-[0.2em] text-[#C90B17] pb-2 mb-2 border-b border-[#013366]/8">
                        {menu.title}
                      </div>
                      <div className="grid grid-cols-1 gap-1">
                        {menu.links.map((item) => (
                          <a
                            key={item.label}
                            href={item.href}
                            onClick={() => {
                              if (item.category && onSelectCategory) onSelectCategory(item.category);
                              setOpenMenu(null);
                            }}
                            className="group flex items-start justify-between gap-3 p-2.5 rounded-[0.25rem] hover:bg-[#F4F8FC] transition-colors"
                          >
                            <div>
                              <div className="font-display text-sm font-bold uppercase text-[#013366] group-hover:text-[#C90B17] transition-colors">
                                {item.label}
                              </div>
                              <div className="text-xs text-[#013366]/70 mt-0.5">{item.desc}</div>
                            </div>
                            <ArrowUpRight className="w-4 h-4 text-[#013366]/40 group-hover:text-[#C90B17] shrink-0 mt-0.5" />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}

            <a
              href="#catalog"
              className="px-3.5 md:px-4 h-full flex items-center font-display text-[0.75rem] font-bold uppercase tracking-wider text-[#013366] border-b border-b-transparent hover:border-b-[#C90B17] hover:bg-[#F4F8FC] hover:text-[#C90B17] transition-colors whitespace-nowrap"
            >
              Catalog
            </a>
            <a
              href="#calendar-flipbook"
              className="px-3.5 md:px-4 h-full flex items-center font-display text-[0.75rem] font-bold uppercase tracking-wider text-[#013366] border-b border-b-transparent hover:border-b-[#C90B17] hover:bg-[#F4F8FC] hover:text-[#C90B17] transition-colors whitespace-nowrap"
            >
              Calendar
            </a>
            <a
              href="#flipbook"
              className="px-3.5 md:px-4 h-full flex items-center font-display text-[0.75rem] font-bold uppercase tracking-wider text-[#013366] border-b border-b-transparent hover:border-b-[#C90B17] hover:bg-[#F4F8FC] hover:text-[#C90B17] transition-colors whitespace-nowrap"
            >
              Flipbook
            </a>
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center gap-1.5 h-8 px-3.5 bg-white border border-[#013366]/15 text-[#013366] hover:bg-[#013366] hover:border-[#013366] hover:text-white rounded-[0.25rem] font-mono text-[0.625rem] font-bold uppercase tracking-wider transition-colors"
            >
              Contact
            </a>
            <button
              type="button"
              onClick={() => onOpenQuote(null)}
              className="inline-flex items-center gap-1.5 h-8 px-3.5 bg-[#C90B17] text-white hover:bg-[#9F0812] rounded-[0.25rem] font-mono text-[0.625rem] font-bold uppercase tracking-wider transition-colors cursor-pointer"
            >
              Request Quote
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="md:hidden inline-flex items-center justify-center w-8 h-8 bg-[#013366] text-white hover:bg-[#C90B17] rounded-[0.25rem] transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile slide-over drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[120] md:hidden">
          <div
            className="absolute inset-0 bg-[#001833]/70 backdrop-blur-[0.125rem]"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute right-0 top-0 bottom-0 w-full max-w-sm bg-white flex flex-col shadow-2xl">
            <div className="bg-[#013366] text-white p-4 flex items-center justify-between">
              <img
                src="/images/logo-light.png"
                alt="Precast Engineers"
                className="h-9 w-auto object-contain"
              />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="w-9 h-9 flex items-center justify-center bg-white/10 hover:bg-[#C90B17] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSearchSubmit} className="p-4 bg-[#F0F4F8]">
              <div className="flex bg-white">
                <input
                  type="text"
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                  placeholder="Search units, ASTM, DOT..."
                  className="flex-1 px-3 py-2 text-xs text-[#013366] placeholder:text-[#013366]/50 focus:outline-none"
                />
                <button type="submit" className="px-3 bg-[#013366] text-white">
                  <Search className="w-4 h-4" />
                </button>
              </div>
            </form>

            <div className="flex-1 overflow-y-auto">
              {MEGA_MENUS.map((menu) => {
                const expanded = mobileExpanded === menu.title;
                return (
                  <div key={menu.title}>
                    <button
                      type="button"
                      onClick={() => setMobileExpanded(expanded ? null : menu.title)}
                      className="w-full px-5 py-3.5 flex items-center justify-between font-display text-sm font-bold uppercase text-[#013366] hover:bg-[#F0F4F8]"
                    >
                      <span>{menu.title}</span>
                      {expanded ? (
                        <Minus className="w-4 h-4 text-[#C90B17]" />
                      ) : (
                        <Plus className="w-4 h-4 text-[#013366]" />
                      )}
                    </button>
                    {expanded && (
                      <div className="bg-[#F0F4F8] px-5 pb-3 space-y-1">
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
                            <div className="text-xs font-bold uppercase text-[#013366]">{item.label}</div>
                            <div className="text-[0.6875rem] text-[#013366]/65">{item.desc}</div>
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              <div className="p-4 space-y-2 bg-white">
                <a
                  href="#catalog"
                  onClick={() => setMobileOpen(false)}
                  className="block w-full py-2.5 px-4 text-center font-mono text-xs font-bold uppercase bg-[#013366] text-white"
                >
                  Systems Guide &amp; Quote
                </a>
                <a
                  href="#calendar-flipbook"
                  onClick={() => setMobileOpen(false)}
                  className="block w-full py-2.5 px-4 text-center font-mono text-xs font-bold uppercase border border-[#013366]/15 bg-[#F4F8FC] text-[#013366]"
                >
                  Calendar Catalog (15 Sheets)
                </a>
                <a
                  href="#flipbook"
                  onClick={() => setMobileOpen(false)}
                  className="block w-full py-2.5 px-4 text-center font-mono text-xs font-bold uppercase text-[#013366]"
                >
                  Digital Flipbook Catalog
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenQuote(null);
                  }}
                  className="block w-full py-2.5 px-4 text-center font-mono text-xs font-bold uppercase bg-[#C90B17] text-white"
                >
                  Request a Proposal
                </button>
              </div>
            </div>

            <div className="p-4 bg-[#002247] text-white text-[0.6875rem] font-mono space-y-1">
              <div className="text-white/60 uppercase tracking-widest text-[0.625rem]">Region Code</div>
              <div className="font-bold">{activeRegion.label} — {activeRegion.standards}</div>
              <div className="text-white/75 pt-1">{COMPANY.phone}</div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
