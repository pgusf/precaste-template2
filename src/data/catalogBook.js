import { PRODUCTS } from './catalog.js';

export const BOOK_SECTIONS = [
  {
    id: 'catch-basins',
    num: '01',
    short: 'Basins',
    title: 'Catch Basins & Inlets',
    standard: 'ASTM C857 / AASHTO M-306',
    description:
      'Highway-grade curb inlets, combination gutter boxes, drop inlets, and deep-sump stormwater basins engineered for HS-20 and HL-93 traffic loading.',
    heroImage: '/images/products/combo-curb-gutter-inlet.jpg',
    highlights: ['12 Standard Assemblies', 'HL-93 & HS-20 Rated', 'ADA & Bike-Safe Grates'],
  },
  {
    id: 'manholes',
    num: '02',
    short: 'Manholes',
    title: 'Manholes & Cones',
    standard: 'ASTM C478 / AASHTO M-199',
    description:
      'Modular reinforced concrete sanitary and storm manhole stacks with eccentric cones, locking iron hatches, and watertight resilient pipe boots.',
    heroImage: '/images/products/multi-riser-manhole-stack.jpg',
    highlights: ['3 Modular Stacks', '36" – 96" ID Range', 'Butyl / O-Ring Joints'],
  },
  {
    id: 'septic',
    num: '03',
    short: 'Septic',
    title: 'Septic & Interceptors',
    standard: 'ASTM C1227 / CSA B66',
    description:
      'Low-permeability single- and dual-chamber septic tanks, commercial grease interceptors, and dosing chambers tested for zero-leak watertight service.',
    heroImage: '/images/products/septic-tank-triple-riser.jpg',
    highlights: ['4 Watertight Models', '1,000 – 2,000 Gal', 'Vacuum Test Ready'],
  },
  {
    id: 'trench',
    num: '04',
    short: 'Trenches',
    title: 'Trench & Collectors',
    standard: 'ASTM C1433 / ASTM C857',
    description:
      'Wide-span multi-grate trench collectors and interlocking twin-grate basins built for dual parallel trunk lines, loading docks, and highway medians.',
    heroImage: '/images/products/double-pipe-collector.jpg',
    highlights: ['3 Linear Systems', 'Dual 18" Trunk Ports', '5,000–5,500 PSI Mix'],
  },
  {
    id: 'vaults',
    num: '05',
    short: 'Vaults',
    title: 'Vaults & Utility Boxes',
    standard: 'ASTM C858 / AASHTO LRFD',
    description:
      'Underground utility junction vaults and stepped two-tier deep-burial chambers engineered with lockable hatches, knockouts, and lateral soil checks.',
    heroImage: '/images/products/stacked-storm-vault.jpg',
    highlights: ['2 Heavy Assemblies', 'Up to 16 ft Soil Depth', 'Custom Knockouts'],
  },
];

export function buildCatalogBook() {
  const pages = [];
  const sectionStartPages = {};

  // Page 1: Front Cover
  pages.push({
    pageNo: 1,
    kind: 'cover',
    sectionId: 'cover',
    title: 'Precast Engineers™ — 2026 Product Catalog',
    thumbLabel: 'Cover',
    thumbImage: '/images/products/multi-riser-manhole-stack.jpg',
  });

  // Page 2: Inside Front Cover (Engineering Charter & Standards)
  pages.push({
    pageNo: 2,
    kind: 'charter',
    sectionId: 'index',
    title: 'Engineering Charter & Code Compliance',
    thumbLabel: 'Charter',
    thumbImage: '/images/products/combo-curb-gutter-inlet.jpg',
  });

  // Page 3: Catalog Index / Table of Contents (placeholder filled with exact start pages below)
  const tocPageIndex = pages.length;
  pages.push({
    pageNo: 3,
    kind: 'toc',
    sectionId: 'index',
    title: 'Catalog Index — Product Lines',
    thumbLabel: 'Index',
    entries: [],
  });

  // Sections + individual engineering drawing sheets
  BOOK_SECTIONS.forEach((sec) => {
    const startPageNo = pages.length + 1;
    sectionStartPages[sec.id] = startPageNo;

    const unitList = PRODUCTS.filter((p) => p.category === sec.id);

    pages.push({
      pageNo: startPageNo,
      kind: 'section-cover',
      sectionId: sec.id,
      section: sec,
      unitCount: unitList.length,
      title: `${sec.num} · ${sec.title}`,
      thumbLabel: `Sec ${sec.num}`,
      thumbImage: sec.heroImage,
    });

    unitList.forEach((product, idx) => {
      pages.push({
        pageNo: pages.length + 1,
        kind: 'product',
        sectionId: sec.id,
        sectionNum: sec.num,
        sectionTitle: sec.title,
        dwgNo: `PE-${sec.num}-${String(idx + 1).padStart(2, '0')}`,
        product,
        title: `${product.code} — ${product.name}`,
        thumbLabel: product.code,
        thumbImage: product.image,
      });
    });
  });

  // Page 33: Engineering & Quotation Guide
  pages.push({
    pageNo: pages.length + 1,
    kind: 'quote-guide',
    sectionId: 'contact',
    title: 'How to Request Stamped Drawings & Quotes',
    thumbLabel: 'RFQ Guide',
    thumbImage: '/images/products/septic-tank-triple-riser.jpg',
  });

  // Page 34: Back Cover
  pages.push({
    pageNo: pages.length + 1,
    kind: 'back-cover',
    sectionId: 'contact',
    title: 'Precast Engineers™ — Contact & Head Office',
    thumbLabel: 'Back',
    thumbImage: '/images/products/heavy-duty-double-grate.jpg',
  });

  // Fill exact page numbers into the Table of Contents
  pages[tocPageIndex].entries = BOOK_SECTIONS.map((sec) => ({
    id: sec.id,
    num: sec.num,
    title: sec.title,
    standard: sec.standard,
    count: PRODUCTS.filter((p) => p.category === sec.id).length,
    startPage: sectionStartPages[sec.id],
    endPage: sectionStartPages[sec.id] + PRODUCTS.filter((p) => p.category === sec.id).length,
  }));

  return { pages, sectionStartPages };
}

export function buildSpreadIndices(totalPages) {
  // Always pair into 2-page horizontal spreads so spread 0 shows
  // the Precast Catalog Front Cover on the left and Charter on the right
  // (no lonely single page on horizontal desktop view).
  const spreads = [];
  for (let i = 0; i < totalPages; i += 2) {
    if (i + 1 < totalPages) {
      spreads.push([i, i + 1]);
    } else {
      spreads.push([i]);
    }
  }
  return spreads;
}
