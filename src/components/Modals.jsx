import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  FileText,
  ShieldCheck,
  X,
} from 'lucide-react';
import { COMPANY } from '../data/siteContent';

export function ProductSpecModal({ product, onClose, onRequestQuote }) {
  useEffect(() => {
    if (!product) return;
    const onEsc = (e) => e.key === 'Escape' && onClose();
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onEsc);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onEsc);
    };
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-[#001833]/80 backdrop-blur-[0.125rem]">
      <div className="absolute inset-0" onClick={onClose} />
      <div className="relative z-10 w-full max-w-3xl bg-white border border-[#013366]/12 rounded-[0.375rem] shadow-[0_1.25rem_3rem_rgba(0,18,41,0.3)] max-h-[88vh] flex flex-col overflow-hidden">
        {/* Header bar */}
        <div className="px-5 py-3.5 bg-[#013366] text-white flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <span className="px-2 py-0.5 bg-[#C90B17] font-mono text-[0.6875rem] font-bold uppercase">
              {product.code}
            </span>
            <span className="font-display text-base sm:text-lg font-bold uppercase truncate">
              {product.name}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close spec sheet"
            className="w-8 h-8 flex items-center justify-center bg-white/10 hover:bg-[#C90B17] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto grid grid-cols-1 md:grid-cols-12">
          <div className="md:col-span-5 bg-white p-4 border-b border-[#013366]/8 md:border-b-0 md:border-r md:border-r-[#013366]/8 flex flex-col items-center justify-center relative">
            <span className="self-start font-mono text-[0.5625rem] font-bold uppercase tracking-widest text-[#C90B17] bg-[#FCEDEE] px-2 py-0.5 mb-2">
              {product.loadRating}
            </span>
            <img
              src={product.image}
              alt={product.name}
              className="w-full max-h-[14rem] object-contain pe-render-clean"
            />
            <div className="w-full mt-3 pt-2 flex items-center justify-between font-mono text-[0.5625rem] uppercase text-[#013366]/70">
              <span>{product.drawingFormat}</span>
              <span className="font-bold text-[#013366]">{product.standard}</span>
            </div>
          </div>

          <div className="md:col-span-7 p-4 bg-[#F0F4F8] flex flex-col justify-between gap-3">
            <div>
              <div className="font-mono text-[0.5625rem] font-bold uppercase tracking-[0.2em] text-[#C90B17]">
                {product.categoryLabel} · Technical Data Sheet
              </div>
              <p className="text-xs text-[#013366]/85 leading-snug mt-1.5">
                {product.summary}
              </p>

              <div className="grid grid-cols-2 gap-1.5 mt-3">
                <div className="bg-white border border-[#013366]/8 rounded-[0.25rem] p-2">
                  <div className="font-mono text-[0.5625rem] uppercase text-[#013366]/60">Dimensions</div>
                  <div className="font-mono text-[0.6875rem] font-bold text-[#013366] mt-0.5">{product.dimensions}</div>
                </div>
                <div className="bg-white border border-[#013366]/8 rounded-[0.25rem] p-2">
                  <div className="font-mono text-[0.5625rem] uppercase text-[#013366]/60">Pipe Compatibility</div>
                  <div className="font-mono text-[0.6875rem] font-bold text-[#013366] mt-0.5">{product.pipeRange}</div>
                </div>
              </div>

              <div className="mt-3 bg-white border border-[#013366]/8 rounded-[0.25rem] divide-y divide-[#013366]/6 overflow-hidden font-mono text-[0.6875rem]">
                {product.specs.map((s, i) => (
                  <div
                    key={s.label}
                    className={`flex items-center justify-between gap-4 px-2.5 py-1 ${
 i % 2 === 1 ? 'bg-[#F0F4F8]/60' : ''
 }`}
                  >
                    <span className="text-[#013366]/65 uppercase text-[0.625rem]">{s.label}</span>
                    <span className="font-bold text-[#013366] text-right">{s.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1.5">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onRequestQuote(product);
                }}
                className="flex-1 min-w-[10rem] h-9 px-4 bg-[#C90B17] hover:bg-[#9F0812] text-white font-mono text-[0.6875rem] font-bold uppercase tracking-wider inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                Request Stamped Quote
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={onClose}
                className="h-9 px-4 bg-white text-[#013366] hover:bg-[#013366] hover:text-white font-mono text-[0.6875rem] font-bold uppercase tracking-wider transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function QuoteModal({ open, initialProduct, onClose }) {
  const [form, setForm] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    state: '',
    quantity: '',
    service: 'Shop Drawings & PE Stamping',
    details: '',
  });
  const [submittedRef, setSubmittedRef] = useState(null);

  useEffect(() => {
    if (open) {
      setSubmittedRef(null);
      setForm((prev) => ({
        ...prev,
        details: initialProduct
          ? `Requesting quote & stamped shop drawings for ${initialProduct.code} — ${initialProduct.name}.`
          : prev.details,
      }));
      const onEsc = (e) => e.key === 'Escape' && onClose();
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onEsc);
      return () => {
        document.body.style.overflow = '';
        window.removeEventListener('keydown', onEsc);
      };
    }
  }, [open, initialProduct, onClose]);

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const ticket = `PE-RFQ-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`;
    setSubmittedRef(ticket);
  };

  return (
    <div className="fixed inset-0 z-[160] flex items-center justify-center p-4 bg-[#001833]/80 backdrop-blur-[0.125rem]">
      <div className="absolute inset-0" onClick={onClose} />
      <div className="relative z-10 w-full max-w-xl bg-white border border-[#013366]/12 rounded-[0.375rem] shadow-[0_1.25rem_3rem_rgba(0,18,41,0.3)] max-h-[90vh] overflow-y-auto">
        <div className="px-5 py-4 bg-[#013366] text-white flex items-center justify-between gap-4">
          <div>
            <div className="font-mono text-[0.625rem] uppercase tracking-[0.22em] text-[#C90B17] font-bold">
              Direct Engineering Desk
            </div>
            <h3 className="font-display text-xl font-bold uppercase leading-tight">
              Request Proposal &amp; Quote
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quote modal"
            className="w-9 h-9 flex items-center justify-center bg-white/10 hover:bg-[#C90B17] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {submittedRef ? (
          <div className="p-8 text-center space-y-4">
            <div className="w-14 h-14 mx-auto bg-[#013366] text-white flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8 text-[#C90B17]" />
            </div>
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#C90B17] font-bold">
              Intake Logged · {submittedRef}
            </div>
            <h4 className="font-display text-2xl font-bold uppercase text-[#013366]">
              Proposal Request Ready
            </h4>
            <p className="text-sm text-[#013366]/80 max-w-md mx-auto leading-relaxed">
              Thank you, <strong>{form.name || 'partner'}</strong>. Your intake package has been prepared for our engineering desk at <strong>{COMPANY.email}</strong>. Typical response time is within 24 business hours.
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <a
                href={`mailto:${COMPANY.email}?subject=${encodeURIComponent(`[${submittedRef}] ${form.service}`)}&body=${encodeURIComponent(`Name: ${form.name}\nCompany: ${form.company}\nState/DOT: ${form.state}\nQuantity: ${form.quantity}\nDetails: ${form.details}`)}`}
                className="h-10 px-5 bg-[#C90B17] text-white font-mono text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2"
              >
                Open in Email Client
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <button
                type="button"
                onClick={onClose}
                className="h-10 px-5 text-[#013366] font-mono text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-4 space-y-2.5">
            {initialProduct && (
              <div className="flex items-center gap-3 p-3 bg-[#F0F4F8]">
                <ShieldCheck className="w-5 h-5 text-[#C90B17] shrink-0" />
                <div className="font-mono text-xs text-[#013366]">
                  Selected unit: <strong>{initialProduct.code}</strong> — {initialProduct.name}
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block font-mono text-[0.625rem] font-bold uppercase tracking-wider text-[#013366] mb-1">
                  Full Name *
                </label>
                <input
                  required
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="John Miller"
                  className="w-full h-10 px-3 text-sm bg-[#F7FAFD] border border-[#013366]/12 rounded-[0.25rem] text-[#013366] focus:outline-none focus:border-[#C90B17]/50"
                />
              </div>
              <div>
                <label className="block font-mono text-[0.625rem] font-bold uppercase tracking-wider text-[#013366] mb-1">
                  Company *
                </label>
                <input
                  required
                  type="text"
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  placeholder="Precast Plant / Contractor"
                  className="w-full h-10 px-3 text-sm bg-[#F7FAFD] border border-[#013366]/12 rounded-[0.25rem] text-[#013366] focus:outline-none focus:border-[#C90B17]/50"
                />
              </div>
              <div>
                <label className="block font-mono text-[0.625rem] font-bold uppercase tracking-wider text-[#013366] mb-1">
                  Work Email *
                </label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@company.com"
                  className="w-full h-10 px-3 text-sm bg-[#F7FAFD] border border-[#013366]/12 rounded-[0.25rem] text-[#013366] focus:outline-none focus:border-[#C90B17]/50"
                />
              </div>
              <div>
                <label className="block font-mono text-[0.625rem] font-bold uppercase tracking-wider text-[#013366] mb-1">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+1 (000) 000-0000"
                  className="w-full h-10 px-3 text-sm bg-[#F7FAFD] border border-[#013366]/12 rounded-[0.25rem] text-[#013366] focus:outline-none focus:border-[#C90B17]/50"
                />
              </div>
              <div>
                <label className="block font-mono text-[0.625rem] font-bold uppercase tracking-wider text-[#013366] mb-1">
                  State / DOT Jurisdiction
                </label>
                <input
                  type="text"
                  value={form.state}
                  onChange={(e) => setForm({ ...form, state: e.target.value })}
                  placeholder="e.g. NY DOT, TX DOT, Ontario"
                  className="w-full h-10 px-3 text-sm bg-[#F7FAFD] border border-[#013366]/12 rounded-[0.25rem] text-[#013366] focus:outline-none focus:border-[#C90B17]/50"
                />
              </div>
              <div>
                <label className="block font-mono text-[0.625rem] font-bold uppercase tracking-wider text-[#013366] mb-1">
                  Quantity / Scope
                </label>
                <input
                  type="text"
                  value={form.quantity}
                  onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                  placeholder="e.g. 12 Units / Full Project"
                  className="w-full h-10 px-3 text-sm bg-[#F7FAFD] border border-[#013366]/12 rounded-[0.25rem] text-[#013366] focus:outline-none focus:border-[#C90B17]/50"
                />
              </div>
            </div>

            <div>
              <label className="block font-mono text-[0.625rem] font-bold uppercase tracking-wider text-[#013366] mb-1">
                Required Service
              </label>
              <select
                value={form.service}
                onChange={(e) => setForm({ ...form, service: e.target.value })}
                className="w-full h-10 px-3 text-sm text-[#013366] bg-[#F7FAFD] border border-[#013366]/12 rounded-[0.25rem] focus:outline-none focus:border-[#C90B17]/50"
              >
                <option>Shop Drawings &amp; PE Stamping</option>
                <option>Precast Product Manufacturing / Supply</option>
                <option>BIM / 3D Modelling &amp; CAD/CAM Export</option>
                <option>3D Render Library &amp; Flipbook Catalog</option>
                <option>Plant Audit &amp; Custom Mold Design</option>
              </select>
            </div>

            <div>
              <label className="block font-mono text-[0.625rem] font-bold uppercase tracking-wider text-[#013366] mb-1">
                Project Details &amp; Specifications *
              </label>
              <textarea
                required
                rows={4}
                value={form.details}
                onChange={(e) => setForm({ ...form, details: e.target.value })}
                placeholder="Share load rating (HS-20 / HL-93), burial depth, pipe sizes, or target delivery date..."
                className="w-full p-3 text-sm bg-[#F7FAFD] border border-[#013366]/12 rounded-[0.25rem] text-[#013366] focus:outline-none focus:border-[#C90B17]/50"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <span className="font-mono text-[0.625rem] text-[#013366]/65 uppercase">
                Response Desk: {COMPANY.phone}
              </span>
              <button
                type="submit"
                className="h-11 px-7 bg-[#C90B17] hover:bg-[#9F0812] text-white font-mono text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                Submit RFQ Package
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export function BulletinModal({ bulletin, onClose, onOpenQuote }) {
  useEffect(() => {
    if (!bulletin) return;
    const onEsc = (e) => e.key === 'Escape' && onClose();
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onEsc);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onEsc);
    };
  }, [bulletin, onClose]);

  if (!bulletin) return null;

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-[#001833]/80 backdrop-blur-[0.125rem]">
      <div className="absolute inset-0" onClick={onClose} />
      <div className="relative z-10 w-full max-w-xl bg-white border border-[#013366]/12 rounded-[0.375rem] shadow-[0_1.25rem_3rem_rgba(0,18,41,0.3)] max-h-[88vh] overflow-y-auto">
        <div className="px-5 py-3.5 bg-[#013366] text-white flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 font-mono text-xs">
            <FileText className="w-4 h-4 text-[#C90B17]" />
            <span className="font-bold uppercase">{bulletin.code}</span>
            <span className="text-white/50">·</span>
            <span className="text-white/75">{bulletin.date}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close bulletin"
            className="w-8 h-8 flex items-center justify-center bg-white/10 hover:bg-[#C90B17] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="bg-[#F0F4F8] p-4 flex items-center justify-center max-h-[12rem]">
          <img src={bulletin.image} alt={bulletin.title} className="max-h-[10rem] object-contain pe-render-clean" />
        </div>

        <div className="p-4 space-y-3">
          <div className="flex items-center gap-2 font-mono text-[0.625rem] font-bold uppercase tracking-widest">
            <span className="px-2 py-0.5 bg-[#C90B17] text-white">{bulletin.category}</span>
            <span className="text-[#013366]/65">{bulletin.readTime}</span>
          </div>
          <h3 className="font-display text-2xl font-bold uppercase text-[#013366] leading-tight">
            {bulletin.title}
          </h3>
          <div className="space-y-3 text-sm text-[#013366]/85 leading-relaxed">
            {bulletin.body.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
          <div className="pt-4 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenQuote(null);
              }}
              className="h-10 px-5 bg-[#C90B17] text-white font-mono text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 cursor-pointer"
            >
              Discuss With an Engineer
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="h-10 px-5 text-[#013366] font-mono text-xs font-bold uppercase tracking-wider cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
