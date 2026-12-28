import { useEffect, useState } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { COMPANY, FOOTER_COLUMNS, GROUP_PORTALS } from '../data/siteContent';

const NEED_OPTIONS = [
  'Precast Products & Assemblies',
  'Shop Drawings & Detailing',
  '50-State PE Stamping',
  '3D Renders & Flipbook Catalog',
  'Plant Audit & Custom Mold Design',
];

export function ContactTerminal() {
  const [selectedNeed, setSelectedNeed] = useState(NEED_OPTIONS[0]);
  const [form, setForm] = useState({ name: '', company: '', email: '', notes: '' });
  const [submitted, setSubmitted] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(`PE-DESK-${String(Math.floor(1000 + Math.random() * 9000))}`);
  };

  return (
    <section
      id="contact"
      className="w-full pe-grid-dark text-white py-7 sm:py-9 md:py-10 scroll-mt-16 border-b border-white/10"
    >
      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-7 items-start">
          {/* LEFT: Direct desk selector */}
          <div className="md:col-span-5 space-y-4">
            <div>
              <div className="pe-eyebrow-dark">
                <ShieldCheck className="w-3.5 h-3.5" />
                Contact Terminal
              </div>
              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold uppercase tracking-tight text-white mt-1 leading-none">
                What Do You <span className="bg-[#C90B17] px-2 inline-block">Need?</span>
              </h2>
              <p className="text-xs sm:text-sm text-white/80 leading-snug mt-2">
                Route your inquiry directly to our licensed structural engineering and production drafting desk.
              </p>
            </div>

            <div className="space-y-1">
              {NEED_OPTIONS.map((opt) => {
                const active = selectedNeed === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setSelectedNeed(opt)}
                    className={`w-full px-3.5 py-2 rounded-[0.25rem] border text-left flex items-center justify-between font-mono text-[0.6875rem] font-bold uppercase tracking-wider transition-all cursor-pointer ${
                      active
                        ? 'bg-white border-white text-[#013366] shadow-sm'
                        : 'bg-white/[0.04] border-white/10 text-white/80 hover:text-white hover:bg-white/[0.08]'
                    }`}
                  >
                    <span>{opt}</span>
                    <span
                      className={`w-2.5 h-2.5 rounded-full border ${
                        active ? 'bg-[#C90B17] border-[#C90B17]' : 'border-white/35'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-1.5 pt-1 font-mono text-[0.6875rem]">
              <a
                href={`mailto:${COMPANY.email}`}
                className="flex items-center gap-2.5 p-2.5 rounded-[0.25rem] border border-white/10 bg-[#001833]/75 hover:border-[#C90B17]/50 transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#C90B17] shrink-0" />
                <div>
                  <div className="text-[0.5625rem] text-white/55 uppercase">General &amp; RFQs</div>
                  <div className="font-bold text-white">{COMPANY.email}</div>
                </div>
              </a>
              <a
                href={COMPANY.phoneHref}
                className="flex items-center gap-2.5 p-2.5 rounded-[0.25rem] border border-white/10 bg-[#001833]/75 hover:border-[#C90B17]/50 transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#C90B17] shrink-0" />
                <div>
                  <div className="text-[0.5625rem] text-white/55 uppercase">Phone (USA)</div>
                  <div className="font-bold text-white">{COMPANY.phone}</div>
                </div>
              </a>
              <div className="flex items-center gap-2.5 p-2.5 rounded-[0.25rem] border border-white/10 bg-[#001833]/75">
                <MapPin className="w-3.5 h-3.5 text-[#C90B17] shrink-0" />
                <div>
                  <div className="text-[0.5625rem] text-white/55 uppercase">USA Head Office</div>
                  <div className="font-bold text-white">{COMPANY.address}</div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Inline Intake Form */}
          <div className="md:col-span-7 bg-white text-[#013366] border border-white/15 rounded-[0.375rem] shadow-[0_1rem_2.5rem_rgba(0,18,41,0.3)] overflow-hidden">
            <div className="px-4 py-2.5 bg-[#001833] text-white border-b border-white/10 flex items-center justify-between gap-2">
              <span className="font-mono text-xs font-bold uppercase tracking-wider">
                Topic: <span className="text-[#C90B17]">{selectedNeed}</span>
              </span>
              <span className="font-mono text-[0.625rem] text-white/60 uppercase">24-HR Desk</span>
            </div>

            {submitted ? (
              <div className="p-8 sm:p-10 text-center space-y-4">
                <div className="w-14 h-14 mx-auto bg-[#013366] flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8 text-[#C90B17]" />
                </div>
                <div className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#C90B17]">
                  Reference ID · {submitted}
                </div>
                <h3 className="font-display text-2xl font-bold uppercase text-[#013366]">
                  Inquiry Dispatched
                </h3>
                <p className="text-sm text-[#013366]/80 max-w-md mx-auto">
                  Thank you, <strong>{form.name}</strong>. Our engineering team will reply to <strong>{form.email}</strong> regarding <strong>{selectedNeed}</strong>.
                </p>
                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  <a
                    href={`mailto:${COMPANY.email}?subject=${encodeURIComponent(`[${submitted}] ${selectedNeed}`)}&body=${encodeURIComponent(`Name: ${form.name}\nCompany: ${form.company}\nEmail: ${form.email}\n\n${form.notes}`)}`}
                    className="h-10 px-5 bg-[#C90B17] text-white font-mono text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2"
                  >
                    Send Copy via Email
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(null);
                      setForm({ name: '', company: '', email: '', notes: '' });
                    }}
                    className="h-10 px-5 text-[#013366] font-mono text-xs font-bold uppercase tracking-wider cursor-pointer"
                  >
                    New Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-3.5 sm:p-4 space-y-2.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div>
                    <label className="block font-mono text-[0.5625rem] font-bold uppercase tracking-wider text-[#013366] mb-1">
                      Full Name *
                    </label>
                    <input
                      required
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full h-8 px-2.5 text-xs bg-[#F7FAFD] border border-[#013366]/12 rounded-[0.25rem] text-[#013366] focus:outline-none focus:border-[#C90B17]/50"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[0.5625rem] font-bold uppercase tracking-wider text-[#013366] mb-1">
                      Company / Plant *
                    </label>
                    <input
                      required
                      type="text"
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                      placeholder="Organization"
                      className="w-full h-8 px-2.5 text-xs bg-[#F7FAFD] border border-[#013366]/12 rounded-[0.25rem] text-[#013366] focus:outline-none focus:border-[#C90B17]/50"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-mono text-[0.5625rem] font-bold uppercase tracking-wider text-[#013366] mb-1">
                    Work Email *
                  </label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="engineer@company.com"
                    className="w-full h-8 px-2.5 text-xs bg-[#F7FAFD] border border-[#013366]/12 rounded-[0.25rem] text-[#013366] focus:outline-none focus:border-[#C90B17]/50"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[0.5625rem] font-bold uppercase tracking-wider text-[#013366] mb-1">
                    Project Brief / Load Requirements *
                  </label>
                  <textarea
                    required
                    rows={2}
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    placeholder="Tell us the unit type, state DOT jurisdiction, quantity, or target drawing turnaround..."
                    className="w-full p-2 text-xs bg-[#F7FAFD] border border-[#013366]/12 rounded-[0.25rem] text-[#013366] focus:outline-none focus:border-[#C90B17]/50"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <span className="font-mono text-[0.5625rem] uppercase text-[#013366]/65">
                    NDA &amp; confidential project review supported
                  </span>
                  <button
                    type="submit"
                    className="h-9 px-5 rounded-[0.25rem] bg-[#C90B17] hover:bg-[#9F0812] text-white font-mono text-[0.6875rem] font-bold uppercase tracking-[0.15em] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    Dispatch Inquiry
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="w-full bg-[#002247] text-white select-none">
      {/* Top Identity Row */}
      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 md:px-8 py-7 border-b border-white/10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-xl">
            <img
              src="/images/logo-light.png"
              alt="Precast Engineers — Empowering Precasters"
              className="h-12 sm:h-14 w-auto object-contain"
            />
            <p className="text-sm text-white/75 leading-relaxed">
              Dedicated exclusively to advancing structural precast technology, 50-state PE stamping, production shop drawings, and industrial foundry systems across the <strong className="text-white">United States and Canada</strong>.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 font-mono text-[0.6875rem]">
            <div className="p-2.5 rounded-[0.25rem] border border-white/10 bg-[#001833]">
              <div className="text-[0.5625rem] text-[#C90B17] font-bold uppercase tracking-widest">Inquiries</div>
              <div className="font-bold text-white mt-0.5 break-all">{COMPANY.email}</div>
            </div>
            <div className="p-2.5 rounded-[0.25rem] border border-white/10 bg-[#001833]">
              <div className="text-[0.5625rem] text-[#C90B17] font-bold uppercase tracking-widest">Phone (USA)</div>
              <div className="font-bold text-white mt-0.5">{COMPANY.phone}</div>
            </div>
            <div className="p-2.5 rounded-[0.25rem] border border-white/10 bg-[#001833]">
              <div className="text-[0.5625rem] text-[#C90B17] font-bold uppercase tracking-widest">Head Office</div>
              <div className="font-bold text-white mt-0.5">Melville, NY 11747</div>
            </div>
          </div>
        </div>
      </div>

      {/* 6-Column Directory */}
      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 md:px-8 py-5 border-b border-white/10">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-5">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="font-mono text-[0.625rem] font-bold uppercase tracking-[0.2em] text-[#C90B17] pb-1.5 mb-2 border-b border-white/10">
                {col.title}
              </h3>
              <ul className="space-y-1.5">
                {col.links.map((label) => (
                  <li key={label}>
                    <a
                      href="#catalog"
                      className="text-xs text-white/75 hover:text-white transition-colors"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Group Portals Band */}
      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 md:px-8 py-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <span className="font-mono text-[0.625rem] font-bold uppercase tracking-[0.22em] text-white/70">
            Our Group Dedicated to Precast
          </span>
          <span className="font-mono text-[0.625rem] uppercase text-[#C90B17] font-bold">
            Select Portal Plate
          </span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
          {GROUP_PORTALS.map((p) => (
            <a
              key={p.code}
              href={p.href}
              className="group p-2.5 rounded-[0.25rem] border border-white/10 bg-[#001833] hover:border-[#C90B17]/60 transition-colors flex flex-col justify-between"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="px-1.5 py-0.5 bg-[#C90B17] text-white font-mono text-[0.5625rem] font-bold">
                  {p.code}
                </span>
                <ArrowUpRight className="w-3 h-3 text-white/40 group-hover:text-white" />
              </div>
              <div className="font-display text-xs font-bold uppercase text-white mt-1.5 leading-tight">
                {p.name}
              </div>
              <div className="text-[0.5625rem] text-white/60 mt-0.5 leading-snug">{p.tagline}</div>
            </a>
          ))}
        </div>
      </div>

      {/* Legal Bar */}
      <div className="bg-[#001833]">
        <div className="max-w-[90rem] mx-auto px-4 sm:px-6 md:px-8 py-3.5 flex flex-col md:flex-row items-center justify-between gap-3 font-mono text-[0.625rem] uppercase tracking-wider text-white/65">
          <div>
            © 2026 PRECAST ENGINEERS™ • EMPOWERING PRECASTERS • ALL RIGHTS RESERVED
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a href="#specs" className="hover:text-white">Standards</a>
            <a href="#flipbook" className="hover:text-white">Catalog</a>
            <a href="#contact" className="hover:text-white">Terms</a>
            <a href="#contact" className="hover:text-white">Privacy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function FloatingDock({ onOpenQuote }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > Math.max(200, window.innerWidth * 0.25));
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col rounded-[0.375rem] border border-[#013366]/15 overflow-hidden shadow-[0_0.5rem_1.5rem_rgba(1,51,102,0.18)] divide-y divide-white/10">
      <a
        href={COMPANY.phoneHref}
        aria-label="Call Precast Engineers"
        className="w-11 h-11 bg-[#013366] hover:bg-[#C90B17] text-white flex items-center justify-center transition-colors"
      >
        <Phone className="w-4 h-4" />
      </a>
      <button
        type="button"
        onClick={() => onOpenQuote(null)}
        aria-label="Request Quote"
        className="w-11 h-11 bg-[#C90B17] hover:bg-[#9F0812] text-white flex items-center justify-center transition-colors cursor-pointer"
      >
        <Mail className="w-4 h-4" />
      </button>
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
        className="w-11 h-11 bg-white hover:bg-[#013366] text-[#013366] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
      >
        <ArrowUp className="w-4 h-4" />
      </button>
    </div>
  );
}
