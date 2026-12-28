import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  FileCheck2,
  Layers,
  Mail,
  Send,
  ShieldCheck,
  X,
} from 'lucide-react';
import { PRODUCT_CATEGORIES, PRODUCTS } from '../data/catalog';
import { COMPANY } from '../data/siteContent';

const FAMILY_TABS = PRODUCT_CATEGORIES.filter((c) => c.id !== 'all');

const FAMILY_SUMMARIES = {
  'catch-basins':
    'DOT-compliant curb inlets, combination gutter boxes, and heavy-duty traffic-rated catch basins detailed for rapid crane placement and reliable stormwater capture.',
  manholes:
    'Modular ASTM C478 sanitary and stormwater manhole assemblies featuring eccentric cones, bolt-down iron hatches, watertight pipe boots, and deep-burial reinforcement.',
  septic:
    'Low-permeability single- and dual-chamber septic tanks, grease interceptors, and dosing chambers engineered for vacuum/hydrostatic watertight compliance.',
  trench:
    'Wide-span twin-grate linear drainage basins and double-pipe box collectors designed for arterial highways, freight aprons, and high-runoff commercial sites.',
  vaults:
    'Underground utility, valve, telecom, and stepped two-tier storm vaults engineered with lockable hatch openings, custom conduit knockouts, and lateral soil checks.',
};

export default function CatalogSection({
  activeCat,
  onSelectCat,
  externalQuery,
  onClearExternalQuery,
  onViewProduct,
}) {
  const effectiveCat = activeCat === 'all' ? FAMILY_TABS[0].id : activeCat;

  const familyProducts = useMemo(
    () => PRODUCTS.filter((p) => p.category === effectiveCat),
    [effectiveCat]
  );

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [rfqForm, setRfqForm] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    state: '',
    quantity: '',
    notes: '',
  });
  const [submittedTicket, setSubmittedTicket] = useState(null);

  // Reset selected unit when switching family tabs
  useEffect(() => {
    setSelectedIndex(0);
    setSubmittedTicket(null);
  }, [effectiveCat]);

  // If user searches from the top utility bar, jump straight to the matching family & unit
  useEffect(() => {
    const q = (externalQuery || '').trim().toLowerCase();
    if (!q) return;
    const match = PRODUCTS.find(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.code.toLowerCase().includes(q) ||
        p.standard.toLowerCase().includes(q) ||
        p.loadRating.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q)
    );
    if (match) {
      const catList = PRODUCTS.filter((p) => p.category === match.category);
      const idx = catList.findIndex((p) => p.id === match.id);
      if (match.category !== effectiveCat) {
        onSelectCat(match.category);
      }
      setTimeout(() => setSelectedIndex(Math.max(0, idx)), 0);
      setSubmittedTicket(null);
    }
  }, [externalQuery]);

  const activeUnit = familyProducts[selectedIndex] || familyProducts[0] || PRODUCTS[0];
  const activeTabInfo = FAMILY_TABS.find((t) => t.id === effectiveCat) || FAMILY_TABS[0];

  const prevUnit = () => {
    setSelectedIndex((i) => (i - 1 + familyProducts.length) % familyProducts.length);
    setSubmittedTicket(null);
  };

  const nextUnit = () => {
    setSelectedIndex((i) => (i + 1) % familyProducts.length);
    setSubmittedTicket(null);
  };

  const scrollToQuotationForm = () => {
    const el = document.getElementById('unit-quotation-form');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const handleRfqSubmit = (e) => {
    e.preventDefault();
    const ticket = `PE-RFQ-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`;
    setSubmittedTicket(ticket);
  };

  return (
    <section
      id="catalog"
      className="w-full pe-grid-light py-6 sm:py-8 md:py-9 scroll-mt-16 border-b border-[#013366]/8"
    >
      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 md:px-8">
        {/* Clean Header — zero redundant counters */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 pb-3 border-b border-[#013366]/10">
          <div>
            <div className="pe-eyebrow-light">
              <Layers className="w-3.5 h-3.5" />
              Technical Information &amp; Custom Quotation
            </div>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold uppercase tracking-tight text-[#013366] mt-1 leading-none">
              Precast Systems <span className="text-[#C90B17]">Guide</span>
            </h2>
          </div>

          <div className="max-w-md md:text-right">
            <p className="text-xs sm:text-sm text-[#013366]/80 leading-snug">
              Inspect structural specs, concrete mixes, and load ratings by family. No public prices listed — submit the form below for a custom engineered quotation.
            </p>
          </div>
        </div>

        {/* Search notice (only if top search is active) */}
        {externalQuery && (
          <div className="mt-4 inline-flex items-center gap-2 bg-[#013366] text-white px-3 py-1.5 font-mono text-[0.6875rem]">
            <span>Showing match for &ldquo;{externalQuery}&rdquo;</span>
            <button
              type="button"
              onClick={onClearExternalQuery}
              aria-label="Clear search"
              className="hover:text-[#C90B17] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Single-Line Crisp 5-Family Tab Rail */}
        <div
          className="mt-3 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-1.5 p-1 bg-white border border-[#013366]/10 rounded-[0.375rem] shadow-[0_0.125rem_0.5rem_rgba(1,51,102,0.03)]"
          role="tablist"
          aria-label="Precast product families"
        >
          {FAMILY_TABS.map((tab) => {
            const active = tab.id === effectiveCat;
            const count = PRODUCTS.filter((p) => p.category === tab.id).length;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectCat(tab.id)}
                className={`px-2.5 sm:px-3 py-2 rounded-[0.25rem] text-left transition-all cursor-pointer flex items-center justify-between gap-2 ${
                  active
                    ? 'bg-[#013366] text-white shadow-sm'
                    : 'bg-transparent text-[#013366] hover:bg-[#F4F8FC]'
                }`}
              >
                <span className="font-display text-xs sm:text-[0.8125rem] font-bold uppercase tracking-wide leading-tight">
                  {tab.label}
                </span>
                <span
                  className={`shrink-0 px-1.5 py-0.5 rounded-[0.25rem] font-mono text-[0.625rem] font-bold ${
                    active ? 'bg-[#C90B17] text-white' : 'bg-[#F4F8FC] text-[#013366]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* MAIN ENGINEERING DOSSIER CARD (Replaces crowded 24-card grid!) */}
        <div className="mt-3 bg-white border border-[#013366]/10 rounded-[0.375rem] shadow-[0_0.5rem_1.5rem_rgba(1,51,102,0.055)] overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-12">
            {/* LEFT: Clean Spacious Studio Render Stage */}
            <div className="md:col-span-6 p-3.5 sm:p-4 flex flex-col justify-between bg-white border-b border-[#013366]/8 md:border-b-0 md:border-r md:border-r-[#013366]/8">
              {/* Top metadata row */}
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#013366]/8">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="px-2.5 py-1 bg-[#013366] text-white font-mono text-[0.6875rem] font-bold uppercase tracking-wider shrink-0">
                    {activeUnit.code}
                  </span>
                  <span className="px-2.5 py-1 bg-[#C90B17] text-white font-mono text-[0.6875rem] font-bold uppercase tracking-wider shrink-0">
                    {activeUnit.loadRating}
                  </span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="font-mono text-[0.625rem] font-bold uppercase tracking-wider text-[#013366]/65">
                    {String(selectedIndex + 1).padStart(2, '0')} / {String(familyProducts.length).padStart(2, '0')}
                  </span>
                  <div className="flex items-center border border-[#013366]/12 rounded-[0.25rem] overflow-hidden divide-x divide-[#013366]/10">
                    <button
                      type="button"
                      onClick={prevUnit}
                      aria-label="Previous assembly"
                      className="p-1.5 text-[#013366] hover:bg-[#013366] hover:text-white transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={nextUnit}
                      aria-label="Next assembly"
                      className="p-1.5 text-[#013366] hover:bg-[#013366] hover:text-white transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Seamless floating studio render (NO gray box halo!) */}
              <div className="relative my-2 aspect-[16/9] max-h-[12rem] w-full bg-white rounded-[0.25rem] flex items-center justify-center p-2">
                <img
                  key={activeUnit.id}
                  src={activeUnit.image}
                  alt={activeUnit.name}
                  className="max-h-full max-w-full object-contain pe-render-clean spread-enter"
                />
              </div>

              {/* Clean compact model-selector strip for the active family */}
              <div className="pt-2.5 border-t border-[#013366]/8">
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="font-mono text-[0.625rem] font-bold uppercase tracking-[0.2em] text-[#013366]/60">
                    Select {activeTabInfo.short} Assembly
                  </span>
                  <span className="font-mono text-[0.625rem] uppercase text-[#C90B17] font-bold">
                    Quote Only · No Listed Price
                  </span>
                </div>
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {familyProducts.map((item, idx) => {
                    const isCurr = idx === selectedIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setSelectedIndex(idx);
                          setSubmittedTicket(null);
                        }}
                        title={item.name}
                        className={`group shrink-0 w-16 sm:w-20 flex flex-col rounded-[0.25rem] border overflow-hidden transition-all cursor-pointer ${
                          isCurr
                            ? 'border-[#C90B17]/50 bg-[#FCEDEE]/30 shadow-sm'
                            : 'border-[#013366]/10 bg-white hover:border-[#013366]/30'
                        }`}
                      >
                        <div className="h-9 sm:h-10 p-1 flex items-center justify-center bg-white">
                          <img
                            src={item.image}
                            alt={item.code}
                            className="max-h-full max-w-full object-contain pe-render-clean"
                          />
                        </div>
                        <div
                          className={`px-1 py-1 font-mono text-[0.5625rem] font-bold uppercase text-center truncate w-full ${
 isCurr ? 'bg-[#C90B17] text-white' : 'bg-[#F0F4F8] text-[#013366]'
 }`}
                        >
                          {item.code}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* RIGHT: Engineering Information Panel (NO prices!) */}
            <div className="md:col-span-6 p-3.5 sm:p-4 bg-[#F4F8FC]/75 flex flex-col justify-between gap-2.5">
              <div>
                <div className="flex flex-wrap items-center gap-2 font-mono text-[0.5625rem] font-bold uppercase tracking-[0.2em]">
                  <span className="text-[#C90B17]">{activeUnit.categoryLabel}</span>
                  <span className="text-[#013366]/40">·</span>
                  <span className="text-[#013366]">{activeUnit.standard}</span>
                </div>

                <h3 className="font-display text-lg sm:text-xl font-bold uppercase tracking-tight text-[#013366] leading-tight mt-0.5">
                  {activeUnit.name}
                </h3>

                <p className="text-[0.6875rem] text-[#013366]/85 leading-snug mt-1 line-clamp-2">
                  {activeUnit.summary}
                </p>

                {/* Clean 2-column Key Engineering Facts */}
                <div className="grid grid-cols-2 gap-1.5 mt-2">
                  <div className="bg-white border border-[#013366]/8 rounded-[0.25rem] px-2.5 py-1.5">
                    <div className="font-mono text-[0.5625rem] uppercase tracking-wider text-[#013366]/55">
                      Nominal Dimensions
                    </div>
                    <div className="font-mono text-[0.6875rem] font-bold text-[#013366] mt-0.5">
                      {activeUnit.dimensions}
                    </div>
                  </div>
                  <div className="bg-white border border-[#013366]/8 rounded-[0.25rem] px-2.5 py-1.5">
                    <div className="font-mono text-[0.5625rem] uppercase tracking-wider text-[#013366]/55">
                      Pipe Compatibility
                    </div>
                    <div className="font-mono text-[0.6875rem] font-bold text-[#013366] mt-0.5">
                      {activeUnit.pipeRange}
                    </div>
                  </div>
                  <div className="bg-white border border-[#013366]/8 rounded-[0.25rem] px-2.5 py-1.5">
                    <div className="font-mono text-[0.5625rem] uppercase tracking-wider text-[#013366]/55">
                      Concrete Strength
                    </div>
                    <div className="font-mono text-[0.6875rem] font-bold text-[#013366] mt-0.5">
                      {activeUnit.strength}
                    </div>
                  </div>
                  <div className="bg-white border border-[#013366]/8 rounded-[0.25rem] px-2.5 py-1.5">
                    <div className="font-mono text-[0.5625rem] uppercase tracking-wider text-[#013366]/55">
                      Wall Thickness
                    </div>
                    <div className="font-mono text-[0.6875rem] font-bold text-[#013366] mt-0.5">
                      {activeUnit.wallThickness}
                    </div>
                  </div>
                </div>

                {/* Spec Sheet Matrix */}
                <div className="mt-2 bg-white border border-[#013366]/8 rounded-[0.25rem] divide-y divide-[#013366]/6 overflow-hidden font-mono text-[0.625rem]">
                  {activeUnit.specs.map((s, i) => (
                    <div
                      key={s.label}
                      className={`flex items-center justify-between gap-4 px-2.5 py-1 ${
                        i % 2 === 1 ? 'bg-[#F4F8FC]/60' : ''
                      }`}
                    >
                      <span className="text-[0.5625rem] uppercase text-[#013366]/65">{s.label}</span>
                      <span className="font-bold text-[#013366] text-right">{s.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Row (No price — pure Quote Request & Full Spec Sheet) */}
              <div className="pt-2 border-t border-[#013366]/8 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 font-mono text-[0.625rem] text-[#013366]/80">
                  <FileCheck2 className="w-3.5 h-3.5 text-[#C90B17] shrink-0" />
                  <span>Pricing: <strong className="text-[#013366] uppercase">Custom Quote Only</strong></span>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => onViewProduct(activeUnit)}
                    className="h-8 px-3 bg-white border border-[#013366]/15 rounded-[0.25rem] text-[#013366] hover:bg-[#013366] hover:border-[#013366] hover:text-white font-mono text-[0.625rem] font-bold uppercase tracking-wider inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Eye className="w-3 h-3" />
                    Full Spec Sheet
                  </button>
                  <button
                    type="button"
                    onClick={scrollToQuotationForm}
                    className="h-8 px-3.5 rounded-[0.25rem] bg-[#C90B17] hover:bg-[#9F0812] text-white font-mono text-[0.625rem] font-bold uppercase tracking-wider inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    Request Quotation
                    <ArrowUpRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* INTEGRATED INLINE QUOTATION FORM STRIP (Directly attached for the selected unit!) */}
          <div
            id="unit-quotation-form"
            className="bg-[#013366] text-white border-t border-white/10 p-3.5 sm:p-4 scroll-mt-16"
          >
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-5 items-center">
              {/* Left: Active Unit Badge */}
              <div className="md:col-span-4 space-y-1.5">
                <div className="inline-flex items-center gap-1.5 font-mono text-[0.5625rem] font-bold uppercase tracking-[0.22em] text-[#C90B17]">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Direct Quotation Form
                </div>
                <h3 className="font-display text-base sm:text-lg font-bold uppercase leading-tight">
                  Request Quote For{' '}
                  <span className="text-[#C90B17]">{activeUnit.code}</span>
                </h3>

                <div className="flex items-center gap-2 p-1.5 bg-[#001833] border border-white/10 rounded-[0.25rem]">
                  <div className="w-9 h-9 bg-white p-0.5 shrink-0 flex items-center justify-center">
                    <img
                      src={activeUnit.image}
                      alt={activeUnit.code}
                      className="max-h-full max-w-full object-contain pe-render-clean"
                    />
                  </div>
                  <div className="min-w-0 font-mono text-[0.6875rem]">
                    <div className="text-[#C90B17] font-bold uppercase">{activeUnit.code} · {activeUnit.loadRating}</div>
                    <div className="text-white font-semibold truncate">{activeUnit.name}</div>
                    <div className="text-white/60 text-[0.625rem]">{activeUnit.standard} · {activeUnit.drawingFormat}</div>
                  </div>
                </div>
              </div>

              {/* Right: Clean Inline Form */}
              <div className="md:col-span-8">
                {submittedTicket ? (
                  <div className="bg-[#001833] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                    <div className="flex items-start gap-4">
                      <CheckCircle2 className="w-9 h-9 text-[#C90B17] shrink-0 mt-0.5" />
                      <div>
                        <div className="font-mono text-[0.6875rem] font-bold uppercase tracking-widest text-[#C90B17]">
                          Quotation Logged · {submittedTicket}
                        </div>
                        <h4 className="font-display text-xl font-bold uppercase text-white mt-0.5">
                          Ready For {activeUnit.code}
                        </h4>
                        <p className="text-xs text-white/80 mt-1.5 leading-relaxed">
                          Thank you, <strong>{rfqForm.name}</strong>. Your quotation package for <strong>{activeUnit.name}</strong> has been prepared for our desk at <strong>{COMPANY.email}</strong>.
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-2 shrink-0">
                      <a
                        href={`mailto:${COMPANY.email}?subject=${encodeURIComponent(`[${submittedTicket}] Quotation — ${activeUnit.code} ${activeUnit.name}`)}&body=${encodeURIComponent(`Unit: ${activeUnit.code} - ${activeUnit.name}\nStandard: ${activeUnit.standard}\nName: ${rfqForm.name}\nCompany: ${rfqForm.company}\nEmail: ${rfqForm.email}\nPhone: ${rfqForm.phone}\nState/DOT: ${rfqForm.state}\nQuantity: ${rfqForm.quantity}\nNotes: ${rfqForm.notes}`)}`}
                        className="h-10 px-4 bg-[#C90B17] hover:bg-white hover:text-[#013366] text-white font-mono text-[0.6875rem] font-bold uppercase tracking-wider inline-flex items-center justify-center gap-1.5 transition-colors"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        Send Email
                      </a>
                      <button
                        type="button"
                        onClick={() => setSubmittedTicket(null)}
                        className="h-10 px-4 text-white font-mono text-[0.6875rem] font-bold uppercase tracking-wider cursor-pointer"
                      >
                        Edit Form
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleRfqSubmit} className="space-y-1.5">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5">
                      <input
                        required
                        type="text"
                        value={rfqForm.name}
                        onChange={(e) => setRfqForm({ ...rfqForm, name: e.target.value })}
                        placeholder="Full Name *"
                        aria-label="Full Name"
                        className="h-8 px-2.5 bg-white border border-white/80 rounded-[0.25rem] text-[#013366] placeholder:text-[#013366]/50 text-[0.6875rem] font-medium focus:outline-none focus:ring-2 focus:ring-[#C90B17]/35"
                      />
                      <input
                        required
                        type="text"
                        value={rfqForm.company}
                        onChange={(e) => setRfqForm({ ...rfqForm, company: e.target.value })}
                        placeholder="Company / Plant *"
                        aria-label="Company"
                        className="h-8 px-2.5 bg-white border border-white/80 rounded-[0.25rem] text-[#013366] placeholder:text-[#013366]/50 text-[0.6875rem] font-medium focus:outline-none focus:ring-2 focus:ring-[#C90B17]/35"
                      />
                      <input
                        required
                        type="email"
                        value={rfqForm.email}
                        onChange={(e) => setRfqForm({ ...rfqForm, email: e.target.value })}
                        placeholder="Work Email *"
                        aria-label="Work Email"
                        className="h-8 px-2.5 bg-white border border-white/80 rounded-[0.25rem] text-[#013366] placeholder:text-[#013366]/50 text-[0.6875rem] font-medium focus:outline-none focus:ring-2 focus:ring-[#C90B17]/35"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5">
                      <input
                        type="tel"
                        value={rfqForm.phone}
                        onChange={(e) => setRfqForm({ ...rfqForm, phone: e.target.value })}
                        placeholder="Phone Number"
                        aria-label="Phone Number"
                        className="h-8 px-2.5 bg-white border border-white/80 rounded-[0.25rem] text-[#013366] placeholder:text-[#013366]/50 text-[0.6875rem] font-medium focus:outline-none focus:ring-2 focus:ring-[#C90B17]/35"
                      />
                      <input
                        type="text"
                        value={rfqForm.state}
                        onChange={(e) => setRfqForm({ ...rfqForm, state: e.target.value })}
                        placeholder="State / DOT Jurisdiction"
                        aria-label="State or DOT Jurisdiction"
                        className="h-8 px-2.5 bg-white border border-white/80 rounded-[0.25rem] text-[#013366] placeholder:text-[#013366]/50 text-[0.6875rem] font-medium focus:outline-none focus:ring-2 focus:ring-[#C90B17]/35"
                      />
                      <input
                        type="text"
                        value={rfqForm.quantity}
                        onChange={(e) => setRfqForm({ ...rfqForm, quantity: e.target.value })}
                        placeholder="Quantity / Units Needed"
                        aria-label="Quantity Needed"
                        className="h-8 px-2.5 bg-white border border-white/80 rounded-[0.25rem] text-[#013366] placeholder:text-[#013366]/50 text-[0.6875rem] font-medium focus:outline-none focus:ring-2 focus:ring-[#C90B17]/35"
                      />
                    </div>

                    <div className="flex flex-col sm:flex-row gap-1.5">
                      <input
                        type="text"
                        value={rfqForm.notes}
                        onChange={(e) => setRfqForm({ ...rfqForm, notes: e.target.value })}
                        placeholder="Pipe sizes, burial depth, PE stamp requirement, or target delivery notes..."
                        aria-label="Project specifications"
                        className="flex-1 h-8 px-2.5 bg-white border border-white/80 rounded-[0.25rem] text-[#013366] placeholder:text-[#013366]/50 text-[0.6875rem] font-medium focus:outline-none focus:ring-2 focus:ring-[#C90B17]/35"
                      />
                      <button
                        type="submit"
                        className="h-8 px-5 rounded-[0.25rem] bg-[#C90B17] hover:bg-white text-white hover:text-[#013366] font-mono text-[0.625rem] font-bold uppercase tracking-[0.14em] inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer shrink-0"
                      >
                        <Send className="w-3.5 h-3.5" />
                        Submit Quotation Request
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
