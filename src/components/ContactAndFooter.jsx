import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Lock,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { COMPANY, FOOTER_COLUMNS, GROUP_PORTALS } from '../data/siteContent';

const NEED_OPTIONS = [
  'Precast products & assemblies',
  'Shop drawings & detailing',
  '50-state PE stamping',
  '3D renders & flipbook catalogs',
  'Plant audits & custom mold design',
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
      className="w-full bg-white md:bg-[linear-gradient(to_right,#002561_0%,#002561_41.6667%,#FFFFFF_41.6667%,#FFFFFF_100%)] font-sans border-y border-[#00317e]/10 scroll-mt-16"
    >
      <div className="max-w-[90rem] mx-auto grid grid-cols-1 md:grid-cols-12 items-stretch">
        {/* LEFT: Dark navy topic selector & direct details */}
        <div className="md:col-span-5 bg-[#002561] text-white px-5 sm:px-8 md:pl-[5.5rem] md:pr-10 py-6 md:py-7 flex flex-col justify-between">
          <div>
            <div className="inline-flex items-center gap-3">
              <span className="w-6 h-[1.5px] bg-[#006EF1] shrink-0" />
              <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-white/85">
                Contact Our Team
              </span>
            </div>

            <h2 className="text-[2.1rem] sm:text-[2.45rem] md:text-[2.65rem] font-bold tracking-[-0.03em] leading-[1.08] text-white mt-4">
              What do you need?
            </h2>

            <p className="text-[0.875rem] font-normal text-white/75 leading-[1.55] max-w-[23.5rem] mt-3.5">
              Choose a topic so we can direct your inquiry to the right engineering or drafting team.
            </p>

            <div className="mt-7 border-y border-white/12 divide-y divide-white/12">
              {NEED_OPTIONS.map((opt) => {
                const active = selectedNeed === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setSelectedNeed(opt);
                      if (submitted) setSubmitted(null);
                    }}
                    className={`w-full px-3.5 py-3.5 text-left flex items-center gap-3 text-[0.875rem] transition-colors cursor-pointer ${
                      active
                        ? 'bg-white/[0.11] text-white font-semibold shadow-[inset_0.1875rem_0_0_#006EF1]'
                        : 'bg-transparent text-white/80 font-normal hover:bg-white/[0.05] hover:text-white'
                    }`}
                  >
                    <span
                      className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                        active ? 'border-white' : 'border-white/45'
                      }`}
                    >
                      {active && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                    </span>
                    <span className="leading-snug">{opt}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 space-y-3.5 text-[0.875rem] text-white/90">
            <a
              href={`mailto:${COMPANY.email}`}
              className="flex items-center gap-3 hover:text-white transition-colors"
            >
              <Mail className="w-4 h-4 text-white/70 shrink-0" />
              <span>{COMPANY.email}</span>
            </a>
            <a
              href={COMPANY.phoneHref}
              className="flex items-center gap-3 hover:text-white transition-colors"
            >
              <Phone className="w-4 h-4 text-white/70 shrink-0" />
              <span>{COMPANY.phone}</span>
            </a>
            <div className="flex items-center gap-3">
              <MapPin className="w-4 h-4 text-white/70 shrink-0" />
              <span>{COMPANY.address}</span>
            </div>
          </div>
        </div>

        {/* RIGHT: Clean white project inquiry form */}
        <div className="md:col-span-7 bg-white text-[#00317e] px-5 sm:px-8 md:pl-14 md:pr-[5.5rem] py-6 md:py-7 flex flex-col justify-center">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-[#006EF1]">
              Project Inquiry
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-[#5B6E82]">
              <Clock className="w-3.5 h-3.5 text-[#5B6E82] shrink-0" />
              24-hour desk
            </span>
          </div>

          <h3 className="text-[1.75rem] sm:text-[2rem] md:text-[2.05rem] font-bold tracking-[-0.025em] leading-[1.15] text-[#00317e] mt-2.5">
            {submitted ? 'Inquiry received' : selectedNeed}
          </h3>
          <p className="text-xs font-normal text-[#5B6E82] mt-1.5">
            {submitted
              ? `Reference ID ${submitted} · We respond within one business day.`
              : 'All fields are required.'}
          </p>

          {submitted ? (
            <div className="mt-7 py-8 border-t border-[#00317e]/10 space-y-5">
              <div className="inline-flex items-center gap-2.5 text-[#00317e]">
                <CheckCircle2 className="w-5 h-5 text-[#006EF1] shrink-0" />
                <span className="text-sm font-semibold">
                  Routed to our {selectedNeed.toLowerCase()} desk
                </span>
              </div>
              <p className="text-[0.875rem] text-[#4E6178] leading-relaxed max-w-[34rem]">
                Thank you, <strong className="font-semibold text-[#00317e]">{form.name}</strong>. Our engineering team will reply to <strong className="font-semibold text-[#00317e]">{form.email}</strong> with next steps for <strong className="font-semibold text-[#00317e]">{form.company}</strong>.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={`mailto:${COMPANY.email}?subject=${encodeURIComponent(`[${submitted}] ${selectedNeed}`)}&body=${encodeURIComponent(`Name: ${form.name}\nCompany: ${form.company}\nEmail: ${form.email}\n\n${form.notes}`)}`}
                  className="h-11 px-6 rounded-[0.2rem] bg-[#006EF1] hover:bg-[#0054BC] text-white text-[0.875rem] font-medium inline-flex items-center gap-2.5 transition-colors"
                >
                  Send copy via email
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(null);
                    setForm({ name: '', company: '', email: '', notes: '' });
                  }}
                  className="h-11 px-5 rounded-[0.2rem] border border-[#00317e]/18 hover:border-[#00317e]/40 text-[#00317e] text-[0.875rem] font-medium transition-colors cursor-pointer"
                >
                  New inquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-full-name"
                    className="block text-[0.8125rem] font-semibold text-[#00317e] mb-1.5"
                  >
                    Full name
                  </label>
                  <input
                    id="contact-full-name"
                    required
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className="w-full h-11 px-3.5 text-[0.875rem] bg-white border border-[#00317e]/18 rounded-[0.2rem] text-[#00317e] placeholder:text-[#7E8FA2] focus:outline-none focus:border-[#00317e] focus:ring-1 focus:ring-[#00317e]/15 transition-colors"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-company"
                    className="block text-[0.8125rem] font-semibold text-[#00317e] mb-1.5"
                  >
                    Company or plant
                  </label>
                  <input
                    id="contact-company"
                    required
                    type="text"
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    placeholder="Company name"
                    className="w-full h-11 px-3.5 text-[0.875rem] bg-white border border-[#00317e]/18 rounded-[0.2rem] text-[#00317e] placeholder:text-[#7E8FA2] focus:outline-none focus:border-[#00317e] focus:ring-1 focus:ring-[#00317e]/15 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-[0.8125rem] font-semibold text-[#00317e] mb-1.5"
                >
                  Work email
                </label>
                <input
                  id="contact-email"
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="name@company.com"
                  className="w-full h-11 px-3.5 text-[0.875rem] bg-white border border-[#00317e]/18 rounded-[0.2rem] text-[#00317e] placeholder:text-[#7E8FA2] focus:outline-none focus:border-[#00317e] focus:ring-1 focus:ring-[#00317e]/15 transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-notes"
                  className="block text-[0.8125rem] font-semibold text-[#00317e] mb-1.5"
                >
                  Project brief and load requirements
                </label>
                <textarea
                  id="contact-notes"
                  required
                  rows={3}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Include the unit type, quantity, project location, required loads and target delivery date."
                  className="w-full px-3.5 py-2 text-[0.875rem] bg-white border border-[#00317e]/18 rounded-[0.2rem] text-[#00317e] placeholder:text-[#7E8FA2] focus:outline-none focus:border-[#00317e] focus:ring-1 focus:ring-[#00317e]/15 transition-colors resize-y min-h-[5.25rem]"
                />
              </div>

              <div className="pt-1.5 flex flex-wrap items-center justify-between gap-4">
                <span className="inline-flex items-center gap-2 text-xs text-[#5B6E82]">
                  <Lock className="w-3.5 h-3.5 text-[#5B6E82] shrink-0" />
                  Confidential review and NDAs available.
                </span>
                <button
                  type="submit"
                  className="h-11 px-6 rounded-[0.2rem] bg-[#006EF1] hover:bg-[#0054BC] text-white text-[0.875rem] font-medium inline-flex items-center gap-2.5 transition-colors cursor-pointer"
                >
                  Send inquiry
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="w-full bg-[#002054] text-white select-none">
      {/* Top Identity Row */}
      <div className="max-w-[90rem] mx-auto px-5 sm:px-8 md:px-[5.5rem] py-7 border-b border-white/10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-xl">
            <img
              src="/images/logo-light.png"
              alt="Precast Engineers — Empowering Precasters"
              className="h-14 sm:h-[4.25rem] w-auto object-contain"
            />
            <p className="text-sm text-white/75 leading-relaxed">
              Dedicated exclusively to advancing structural precast technology, 50-state PE stamping, production shop drawings, and industrial foundry systems across the <strong className="text-white">United States and Canada</strong>.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 font-mono text-[0.6875rem]">
            <div className="p-2.5 rounded-[0.25rem] border border-white/10 bg-[#00173d]">
              <div className="text-[0.5625rem] text-[#006EF1] font-bold uppercase tracking-widest">Inquiries</div>
              <div className="font-bold text-white mt-0.5 break-all">{COMPANY.email}</div>
            </div>
            <div className="p-2.5 rounded-[0.25rem] border border-white/10 bg-[#00173d]">
              <div className="text-[0.5625rem] text-[#006EF1] font-bold uppercase tracking-widest">Phone (USA)</div>
              <div className="font-bold text-white mt-0.5">{COMPANY.phone}</div>
            </div>
            <div className="p-2.5 rounded-[0.25rem] border border-white/10 bg-[#00173d]">
              <div className="text-[0.5625rem] text-[#006EF1] font-bold uppercase tracking-widest">Head Office</div>
              <div className="font-bold text-white mt-0.5">Melville, NY 11747</div>
            </div>
          </div>
        </div>
      </div>

      {/* 6-Column Directory */}
      <div className="max-w-[90rem] mx-auto px-5 sm:px-8 md:px-[5.5rem] py-5 border-b border-white/10">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-5">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="font-mono text-[0.625rem] font-bold uppercase tracking-[0.2em] text-[#006EF1] pb-1.5 mb-2 border-b border-white/10">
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
      <div className="max-w-[90rem] mx-auto px-5 sm:px-8 md:px-[5.5rem] py-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <span className="font-mono text-[0.625rem] font-bold uppercase tracking-[0.22em] text-white/70">
            Our Group Dedicated to Precast
          </span>
          <span className="font-mono text-[0.625rem] uppercase text-[#006EF1] font-bold">
            Select Portal Plate
          </span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
          {GROUP_PORTALS.map((p) => (
            <a
              key={p.code}
              href={p.href}
              className="group p-2.5 rounded-[0.25rem] border border-white/10 bg-[#00173d] hover:border-[#006EF1]/60 transition-colors flex flex-col justify-between"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="px-1.5 py-0.5 bg-[#006EF1] text-white font-mono text-[0.5625rem] font-bold">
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
      <div className="bg-[#00173d]">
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
    <div className="fixed right-4 bottom-4 z-40 flex flex-col rounded-[0.375rem] border border-[#00317e]/15 overflow-hidden shadow-[0_0.5rem_1.5rem_rgba(0,49,126,0.18)] divide-y divide-white/10">
      <a
        href={COMPANY.phoneHref}
        aria-label="Call Precast Engineers"
        className="w-11 h-11 bg-[#00317e] hover:bg-[#006EF1] text-white flex items-center justify-center transition-colors"
      >
        <Phone className="w-4 h-4" />
      </a>
      <button
        type="button"
        onClick={() => onOpenQuote(null)}
        aria-label="Request Quote"
        className="w-11 h-11 bg-[#006EF1] hover:bg-[#0054BC] text-white flex items-center justify-center transition-colors cursor-pointer"
      >
        <Mail className="w-4 h-4" />
      </button>
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
        className="w-11 h-11 bg-white hover:bg-[#00317e] text-[#00317e] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
      >
        <ArrowUp className="w-4 h-4" />
      </button>
    </div>
  );
}
